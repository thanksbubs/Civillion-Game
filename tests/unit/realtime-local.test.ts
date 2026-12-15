/** The local Realtime stand-in speaks the protocol supabase-js expects (broadcast + presence). */
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { createClient, type RealtimeChannel, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { attachRealtime, type RealtimeServer } from "../../scripts/local-stack/realtime.ts";

let server: Server;
let rt: RealtimeServer;
let url: string;
const clients: SupabaseClient[] = [];

beforeAll(async () => {
  server = createServer((_req, res) => res.writeHead(404).end());
  rt = attachRealtime(server);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(async () => {
  await Promise.all(clients.map((c) => c.removeAllChannels()));
  rt.close();
  await new Promise<void>((r) => server.close(() => r()));
});

const client = () => {
  const c = createClient(url, "local-anon-key", { auth: { persistSession: false, autoRefreshToken: false } });
  clients.push(c);
  return c;
};
const until = async (f: () => boolean, ms = 3000) => {
  const t0 = Date.now();
  while (!f()) {
    if (Date.now() - t0 > ms) throw new Error("timed out");
    await new Promise((r) => setTimeout(r, 20));
  }
};
const join = (ch: RealtimeChannel) =>
  new Promise<void>((resolve, reject) =>
    ch.subscribe((s, err) => (s === "SUBSCRIBED" ? resolve() : s !== "CLOSED" && reject(err ?? new Error(s)))),
  );

describe("local realtime", () => {
  it("relays broadcasts to other members (not the sender) and tracks presence", async () => {
    const got: { who: string; payload: unknown }[] = [];
    const mk = (who: string) => {
      const ch = client().channel("party:TEST", { config: { broadcast: { self: false }, presence: { key: who } } });
      ch.on("broadcast", { event: "state" }, (m) => got.push({ who, payload: m.payload }));
      ch.on("presence", { event: "sync" }, () => {});
      return ch;
    };
    const a = mk("a");
    const b = mk("b");
    await join(a);
    await a.track({ name: "Ada" });
    await join(b);
    await b.track({ name: "Bea" });
    await until(() => Object.keys(a.presenceState()).length === 2 && Object.keys(b.presenceState()).length === 2);
    expect((b.presenceState() as Record<string, { name: string }[]>).a![0]!.name).toBe("Ada");

    expect(await a.send({ type: "broadcast", event: "state", payload: { v: 1, note: "café ☕" } })).toBe("ok");
    await until(() => got.length === 1);
    expect(got).toEqual([{ who: "b", payload: { v: 1, note: "café ☕" } }]);

    await b.unsubscribe();
    await until(() => Object.keys(a.presenceState()).length === 1);
    expect(Object.keys(a.presenceState())).toEqual(["a"]);
  });

  it("keeps rooms separate", async () => {
    const got: string[] = [];
    const x = client().channel("party:XXXX");
    const y = client().channel("party:YYYY");
    y.on("broadcast", { event: "ping" }, () => got.push("y"));
    await join(x);
    await join(y);
    await x.send({ type: "broadcast", event: "ping", payload: {} });
    await new Promise((r) => setTimeout(r, 150));
    expect(got).toEqual([]);
  });
});
