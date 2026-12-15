/** Party room transport over Supabase Realtime (public broadcast channel + presence). */
import type { RealtimeChannel } from "@supabase/supabase-js";
import { getSupabase } from "../lib/supabase.ts";
import type { PresenceMeta, Transport } from "./controller.ts";

/** Consonants only (no vowels → no accidental words), minus easily confused letters. */
export const ROOM_ALPHABET = "BCDFGHJKLMNPQRSTVWXZ";
export const ROOM_CODE_RE = new RegExp(`^[${ROOM_ALPHABET}]{4}$`);

export function newRoomCode(): string {
  const b = crypto.getRandomValues(new Uint8Array(4));
  return Array.from(b, (x) => ROOM_ALPHABET[x % ROOM_ALPHABET.length]).join("");
}

export interface RealtimeRoom extends Transport {
  /** Who was already in the room when we arrived (before we tracked ourselves). */
  initial: Map<string, PresenceMeta>;
}

const toMap = (ch: RealtimeChannel) => {
  const m = new Map<string, PresenceMeta>();
  for (const [key, metas] of Object.entries(ch.presenceState<PresenceMeta>())) {
    const meta = metas[0];
    if (meta && typeof meta.name === "string") m.set(key, { id: key, name: meta.name });
  }
  return m;
};

export async function openRealtimeRoom(code: string, meId: string, timeoutMs = 10_000): Promise<RealtimeRoom> {
  const c = await getSupabase();
  const ch = c.channel(`party:${code}`, { config: { broadcast: { self: false, ack: false }, presence: { key: meId } } });
  const msgCbs: ((e: string, p: unknown) => void)[] = [];
  const presCbs: ((p: Map<string, PresenceMeta>) => void)[] = [];
  let synced: () => void = () => {};
  const firstSync = new Promise<void>((r) => (synced = r));
  for (const event of ["state", "intent"] as const) {
    ch.on("broadcast", { event }, (m) => msgCbs.forEach((cb) => cb(event, m.payload)));
  }
  ch.on("presence", { event: "sync" }, () => {
    synced();
    const p = toMap(ch);
    presCbs.forEach((cb) => cb(p));
  });
  await new Promise<void>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("Couldn’t reach the party server.")), timeoutMs);
    ch.subscribe((status, err) => {
      if (status === "SUBSCRIBED") {
        clearTimeout(t);
        resolve();
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        clearTimeout(t);
        reject(err ?? new Error("Couldn’t reach the party server."));
      }
    });
  });
  // The server sends the current presence right after joining; don't wait forever if it doesn't.
  await Promise.race([firstSync, new Promise((r) => setTimeout(r, 1500))]);
  let open = true;
  return {
    initial: toMap(ch),
    send(event, payload) {
      if (open) void ch.send({ type: "broadcast", event, payload });
    },
    async track(meta) {
      await ch.track({ name: meta.name });
    },
    onMessage: (cb) => void msgCbs.push(cb),
    onPresence: (cb) => void presCbs.push(cb),
    close() {
      if (!open) return;
      open = false;
      void c.removeChannel(ch);
    },
  };
}
