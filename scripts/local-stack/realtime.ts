/**
 * A minimal stand-in for Supabase Realtime: Broadcast + Presence on public channels, speaking the same
 * Phoenix-channel protocol (vsn 2.0.0) as the hosted service, so supabase-js runs unmodified against it.
 *
 *  - Text frames: JSON arrays [join_ref, ref, topic, event, payload] (phx_join, phx_leave, heartbeat,
 *    presence track/untrack, access_token).
 *  - Binary frames: client broadcast push (kind 3) in, server broadcast (kind 4) out.
 *
 * Not implemented (Civillion does not use them): Postgres changes, private channels/RLS, persisted
 * messages, the REST broadcast endpoint. Local development and tests only.
 */
import { randomUUID } from "node:crypto";
import type { IncomingMessage, Server } from "node:http";
import type { Duplex } from "node:stream";
import { WebSocketServer, type WebSocket, type RawData } from "ws";

type Msg = [string | null, string | null, string, string, Record<string, unknown>];
interface Sub {
  joinRef: string;
  key: string;
  presence: boolean;
  self: boolean;
  ack: boolean;
  meta: Record<string, unknown> | null;
}
interface Conn {
  ws: WebSocket;
  subs: Map<string, Sub>;
}

const KIND_PUSH = 3;
const KIND_BROADCAST = 4;

export interface RealtimeServer {
  /** Number of open sockets (for tests). */
  connections(): number;
  close(): void;
}

/** Serve Realtime at /realtime/v1/websocket on an existing HTTP server. */
export function attachRealtime(server: Server): RealtimeServer {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 256 * 1024 });
  const conns = new Set<Conn>();
  const topics = new Map<string, Set<Conn>>();

  const sendJson = (c: Conn, m: Msg) => c.ws.readyState === c.ws.OPEN && c.ws.send(JSON.stringify(m));
  const reply = (c: Conn, m: Msg, response: Record<string, unknown> = {}, status = "ok") =>
    sendJson(c, [m[0], m[1], m[2], "phx_reply", { status, response }]);

  const members = (topic: string) => topics.get(topic) ?? new Set<Conn>();
  const presenceState = (topic: string) => {
    const state: Record<string, { metas: Record<string, unknown>[] }> = {};
    for (const c of members(topic)) {
      const s = c.subs.get(topic);
      if (s?.meta) (state[s.key] ??= { metas: [] }).metas.push(s.meta);
    }
    return state;
  };
  const presenceDiff = (topic: string, key: string, joins: Record<string, unknown>[], leaves: Record<string, unknown>[]) => {
    const diff = {
      joins: joins.length ? { [key]: { metas: joins } } : {},
      leaves: leaves.length ? { [key]: { metas: leaves } } : {},
    };
    for (const c of members(topic)) {
      const s = c.subs.get(topic);
      if (s?.presence) sendJson(c, [null, null, topic, "presence_diff", diff]);
    }
  };

  const leave = (c: Conn, topic: string) => {
    const s = c.subs.get(topic);
    if (!s) return;
    c.subs.delete(topic);
    members(topic).delete(c);
    if (!members(topic).size) topics.delete(topic);
    if (s.meta) presenceDiff(topic, s.key, [], [s.meta]);
  };

  const onText = (c: Conn, raw: string) => {
    let m: Msg;
    try {
      m = JSON.parse(raw) as Msg;
    } catch {
      return;
    }
    const [joinRef, , topic, event, payload] = m;
    if (topic === "phoenix" && event === "heartbeat") return reply(c, m);
    if (event === "phx_join") {
      if (c.subs.has(topic)) leave(c, topic);
      const cfg = (payload.config ?? {}) as {
        broadcast?: { self?: boolean; ack?: boolean };
        presence?: { key?: string; enabled?: boolean };
        private?: boolean;
      };
      if (cfg.private) return reply(c, m, { reason: "private channels are not supported locally" }, "error");
      const sub: Sub = {
        joinRef: joinRef ?? "",
        key: cfg.presence?.key || randomUUID(),
        presence: cfg.presence?.enabled !== false,
        self: Boolean(cfg.broadcast?.self),
        ack: Boolean(cfg.broadcast?.ack),
        meta: null,
      };
      c.subs.set(topic, sub);
      if (!topics.has(topic)) topics.set(topic, new Set());
      topics.get(topic)!.add(c);
      reply(c, m, { postgres_changes: [] });
      if (sub.presence) sendJson(c, [joinRef, null, topic, "presence_state", presenceState(topic)]);
      return;
    }
    const sub = c.subs.get(topic);
    if (!sub) return reply(c, m, { reason: "unmatched topic" }, "error");
    if (event === "phx_leave") {
      leave(c, topic);
      return reply(c, m);
    }
    if (event === "access_token") return reply(c, m);
    if (event === "presence") {
      const old = sub.meta;
      if (payload.event === "track") {
        sub.meta = { ...((payload.payload as Record<string, unknown>) ?? {}), phx_ref: randomUUID().slice(0, 12) };
        presenceDiff(topic, sub.key, [sub.meta], old ? [old] : []);
      } else if (payload.event === "untrack" && old) {
        sub.meta = null;
        presenceDiff(topic, sub.key, [], [old]);
      }
      return reply(c, m);
    }
    if (event === "broadcast") {
      // vsn 1.0.0-style JSON broadcast
      relay(c, topic, sub, String(payload.event ?? ""), payload.payload ?? {});
      if (sub.ack) reply(c, m);
      return;
    }
    reply(c, m, { reason: `unsupported event ${event}` }, "error");
  };

  const relay = (from: Conn, topic: string, sub: Sub, event: string, payload: unknown) => {
    const enc = new TextEncoder();
    const t = enc.encode(topic);
    const e = enc.encode(event);
    const body = enc.encode(JSON.stringify(payload));
    const frame = new Uint8Array(5 + t.length + e.length + body.length);
    frame.set([KIND_BROADCAST, t.length, e.length, 0, 1], 0);
    frame.set(t, 5);
    frame.set(e, 5 + t.length);
    frame.set(body, 5 + t.length + e.length);
    for (const c of members(topic)) {
      if (c === from && !sub.self) continue;
      if (c.ws.readyState === c.ws.OPEN) c.ws.send(frame);
    }
  };

  const onBinary = (c: Conn, buf: Buffer) => {
    if (buf.length < 7 || buf[0] !== KIND_PUSH) return;
    const [joinLen, refLen, topicLen, eventLen, metaLen, encoding] = [buf[1]!, buf[2]!, buf[3]!, buf[4]!, buf[5]!, buf[6]!];
    let o = 7;
    const str = (n: number) => {
      const s = buf.subarray(o, o + n).toString("utf8");
      o += n;
      return s;
    };
    const joinRef = str(joinLen);
    const ref = str(refLen);
    const topic = str(topicLen);
    const event = str(eventLen);
    str(metaLen);
    const sub = c.subs.get(topic);
    if (!sub) return;
    if (encoding !== 1) return; // binary user payloads are not needed here
    let payload: unknown;
    try {
      payload = JSON.parse(buf.subarray(o).toString("utf8"));
    } catch {
      return;
    }
    relay(c, topic, sub, event, payload);
    if (sub.ack) sendJson(c, [joinRef, ref, topic, "phx_reply", { status: "ok", response: {} }]);
  };

  server.on("upgrade", (req: IncomingMessage, socket: Duplex, head: Buffer) => {
    const path = new URL(req.url ?? "/", "http://x").pathname;
    if (path !== "/realtime/v1/websocket") return socket.destroy();
    wss.handleUpgrade(req, socket, head, (ws) => {
      const c: Conn = { ws, subs: new Map() };
      conns.add(c);
      ws.on("message", (data: RawData, isBinary: boolean) => {
        const buf = Array.isArray(data) ? Buffer.concat(data) : Buffer.from(data as ArrayBuffer);
        if (isBinary) onBinary(c, buf);
        else onText(c, buf.toString("utf8"));
      });
      ws.on("close", () => {
        for (const t of [...c.subs.keys()]) leave(c, t);
        conns.delete(c);
      });
      ws.on("error", () => ws.terminate());
    });
  });

  return {
    connections: () => conns.size,
    close: () => {
      for (const c of conns) c.ws.terminate();
      wss.close();
    },
  };
}
