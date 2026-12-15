/** In-memory room transport: same contract as the Realtime one, for tests and offline development. */
import type { PresenceMeta, Transport } from "./controller.ts";

interface Member {
  meta: PresenceMeta | null;
  onMessage: ((event: string, payload: unknown) => void)[];
  onPresence: ((p: Map<string, PresenceMeta>) => void)[];
}

export function memoryHub() {
  const rooms = new Map<string, Set<Member>>();
  const later = (f: () => void) => void Promise.resolve().then(f);
  const presence = (room: Set<Member>) => {
    const m = new Map<string, PresenceMeta>();
    for (const x of room) if (x.meta) m.set(x.meta.id, x.meta);
    return m;
  };
  const notify = (room: Set<Member>) => {
    const p = presence(room);
    for (const x of room) x.onPresence.forEach((cb) => later(() => cb(new Map(p))));
  };
  return {
    /** Open a transport on room `code`. */
    connect(code: string): Transport {
      if (!rooms.has(code)) rooms.set(code, new Set());
      const room = rooms.get(code)!;
      const me: Member = { meta: null, onMessage: [], onPresence: [] };
      room.add(me);
      let open = true;
      return {
        send(event, payload) {
          if (!open) return;
          const copy = JSON.parse(JSON.stringify(payload)) as unknown;
          for (const x of room) if (x !== me) x.onMessage.forEach((cb) => later(() => cb(event, copy)));
        },
        async track(meta) {
          me.meta = meta;
          notify(room);
        },
        onMessage: (cb) => void me.onMessage.push(cb),
        onPresence: (cb) => void me.onPresence.push(cb),
        close() {
          if (!open) return;
          open = false;
          room.delete(me);
          notify(room);
        },
      };
    },
    /** Who is in a room right now. */
    present: (code: string) => [...presence(rooms.get(code) ?? new Set()).keys()],
  };
}
