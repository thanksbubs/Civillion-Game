/**
 * Hard Hat Party controller: runs the pure party reducer for same-screen play, or for an online room
 * where one browser (the host) is authoritative and everyone else sends intents.
 *
 * Online protocol (all messages are broadcasts on the room channel):
 *   host → all:   "state"  { state, at }   full state + the host's clock, after every change
 *   player → host "intent" { from, intent } hello | answer | skip | leave
 * Presence carries { id, name } per open tab. If the host's tab is gone for HOST_GRACE_MS, the first
 * remaining player in seating order promotes themself and carries on from the last state they saw.
 *
 * Framework-free and clock-injectable so the whole flow is unit-tested with an in-memory transport.
 */
import {
  alivePlayers,
  newParty,
  partyReducer,
  playerById,
  type PartyAction,
  type PartySettings,
  type PartyState,
} from "../../engine/party.ts";
import type { TopicId } from "../../engine/types.ts";

export interface PresenceMeta {
  id: string;
  name: string;
}
export interface Transport {
  send(event: "state" | "intent", payload: unknown): void;
  track(meta: PresenceMeta): Promise<void>;
  onMessage(cb: (event: string, payload: unknown) => void): void;
  onPresence(cb: (present: Map<string, PresenceMeta>) => void): void;
  close(): void;
}

export interface PromptSource {
  /** A prompt id from these topics, avoiding `used` where possible. */
  next(topics: TopicId[], used: readonly string[]): Promise<string>;
  /** How many answers a prompt has (to detect "every answer said"). */
  answerCount(id: string): Promise<number>;
}

export type Intent =
  | { type: "hello"; name: string }
  | { type: "answer"; answerIdx: number; points?: number }
  | { type: "skip" }
  | { type: "leave" };

export interface StateMsg {
  state: PartyState;
  at: number;
}

export type Connection = "local" | "connecting" | "open" | "lost";

export interface ControllerOptions {
  source: PromptSource;
  /** Wall clock (ms). Injected for tests. */
  clock?: () => number;
  /** Persist the latest snapshot (online reload/resume). */
  save?: (snap: Snapshot) => void;
}
export interface Snapshot {
  me: PresenceMeta;
  state: PartyState | null;
  offset: number;
}

/** Answers that arrive this long after the turn deadline (network lag) still count, online only. */
export const ANSWER_GRACE_MS = 600;
/** How long the host may be missing from presence before someone else takes over. */
export const HOST_GRACE_MS = 4000;
/** How long a player may be missing before they are removed (lobby / in game). */
export const LOBBY_GRACE_MS = 4000;
export const GAME_GRACE_MS = 20000;
export const TICK_MS = 200;
/** Joiners repeat their hello until a state arrives; a resumed host waits this long for a newer state. */
export const HELLO_RETRY_MS = 1500;
export const RESUME_WAIT_MS = 2000;

type Listener = () => void;

export class PartyController {
  readonly mode: "local" | "online";
  readonly me: PresenceMeta | null;
  state: PartyState | null;
  connection: Connection;
  /** Bumps on every change (state, presence, connection): the UI's snapshot key. */
  rev = 0;
  /** Room clock = local clock + offset (the host's clock is the room clock). */
  private offset = 0;
  private present = new Map<string, PresenceMeta>();
  private absentSince = new Map<string, number>();
  private listeners = new Set<Listener>();
  private busy = false;
  private queue: (() => Promise<void>)[] = [];
  private answerCounts = new Map<string, number>();
  private timer: ReturnType<typeof setInterval> | null = null;
  private clock: () => number;
  private closed = false;
  private resumed = false;
  private helloAt = -Infinity;
  private connectedAt = 0;

  private constructor(
    mode: "local" | "online",
    me: PresenceMeta | null,
    state: PartyState | null,
    private readonly opts: ControllerOptions,
    private readonly transport: Transport | null,
  ) {
    this.mode = mode;
    this.me = me;
    this.state = state;
    this.clock = opts.clock ?? Date.now;
    this.connection = mode === "local" ? "local" : "connecting";
  }

  /** Same-screen party: the device plays every seat. */
  static local(names: string[], settings: Partial<PartySettings>, opts: ControllerOptions): PartyController {
    let s = newParty("p1", names[0] ?? "Player 1", settings);
    names.slice(1).forEach((n, i) => (s = partyReducer(s, { type: "join", id: `p${i + 2}`, name: n })));
    return new PartyController("local", null, s, opts, null);
  }

  /** Host a new online room. */
  static host(transport: Transport, me: PresenceMeta, settings: Partial<PartySettings>, opts: ControllerOptions): PartyController {
    const c = new PartyController("online", me, newParty(me.id, me.name, settings), opts, transport);
    c.wire();
    return c;
  }

  /** Join (or rejoin after a reload) an online room. `resume` restores a saved snapshot. */
  static join(transport: Transport, me: PresenceMeta, opts: ControllerOptions, resume?: Snapshot): PartyController {
    const c = new PartyController("online", me, resume?.state ?? null, opts, transport);
    if (resume) {
      c.offset = resume.offset;
      c.resumed = true;
    }
    c.wire();
    return c;
  }

  // ---------- public API ----------

  subscribe(l: Listener): () => void {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  }
  now(): number {
    return this.clock() + this.offset;
  }
  /** Room clock minus the local clock. */
  get clockOffset(): number {
    return this.offset;
  }
  get isHost(): boolean {
    if (this.mode === "local") return true;
    // A resumed host waits for the room to confirm before acting (someone may have taken over meanwhile).
    return this.connection === "open" && !!this.state && !!this.me && this.state.hostId === this.me.id;
  }
  /** Whose answer the input box submits: the local device answers for whoever's turn it is. */
  get actingId(): string | null {
    if (this.mode === "local") return this.state?.turnPlayerId ?? null;
    return this.me?.id ?? null;
  }
  get isMyTurn(): boolean {
    const s = this.state;
    return !!s && s.phase === "turn" && s.turnPlayerId != null && s.turnPlayerId === this.actingId;
  }
  get inGame(): boolean {
    return this.mode === "local" || (!!this.state && !!this.me && this.state.players.some((p) => p.id === this.me!.id));
  }
  presentIds(): Set<string> {
    return new Set(this.present.keys());
  }

  start(): void {
    if (!this.isHost) return;
    this.run(async () => {
      const s = this.state!;
      const promptId = await this.opts.source.next(s.settings.topics, []);
      this.apply({ type: "start", now: this.now(), promptId });
    });
  }
  rematch(): void {
    if (!this.isHost) return;
    this.run(async () => {
      const s = this.state!;
      const promptId = await this.opts.source.next(s.settings.topics, s.usedPrompts);
      this.apply({ type: "rematch", now: this.now(), promptId });
    });
  }
  setSettings(settings: Partial<PartySettings>): void {
    if (this.isHost) this.apply({ type: "settings", settings });
  }
  /** A matched answer; `points` is its tier's score and builds the player's tower. */
  answer(answerIdx: number, points = 0): void {
    const id = this.actingId;
    if (!id) return;
    if (this.isHost) this.hostAnswer(id, answerIdx, points);
    else this.intent({ type: "answer", answerIdx, points });
  }
  /** Interstitial Skip: the host (or the single device) advances; anyone else votes "ready". */
  skip(): void {
    if (this.isHost) this.hostSkip(this.me?.id ?? "local", true);
    else this.intent({ type: "skip" });
  }
  leave(): void {
    if (this.closed) return;
    if (this.mode === "online" && this.me) {
      if (this.isHost && this.state) {
        // hand the room to the next player before going
        const next = this.state.players.find((p) => p.id !== this.me!.id && !p.left && this.present.has(p.id));
        let s = partyReducer(this.state, { type: "leave", id: this.me.id, now: this.now() });
        if (next) s = partyReducer(s, { type: "promoteHost", id: next.id });
        this.state = s;
        this.broadcast();
      } else this.intent({ type: "leave" });
    }
    this.close();
  }
  close(): void {
    this.closed = true;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.transport?.close();
  }
  /** Start the host loop (timeouts, interstitials). Called by the UI once mounted; tests call tick(). */
  startTimer(): void {
    if (!this.timer && !this.closed) this.timer = setInterval(() => this.tick(), TICK_MS);
  }
  stopTimer(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  /** One step of the host loop. Safe to call on any client: non-hosts only watch for a missing host. */
  tick(): void {
    if (this.closed) return;
    if (this.mode === "online" && this.connection === "connecting" && this.connectedAt) {
      const t = this.clock();
      const mine = this.state && this.me && this.state.hostId === this.me.id;
      if (mine && t - this.connectedAt >= RESUME_WAIT_MS) {
        // nobody newer answered: carry on hosting from the saved state
        this.connection = "open";
        this.broadcast();
      } else if (t - this.helloAt >= HELLO_RETRY_MS) {
        this.helloAt = t;
        this.hello();
      }
    }
    if (!this.state) return;
    if (this.mode === "online") this.watchPresence();
    if (!this.isHost || this.busy) return;
    const s = this.state;
    const t = this.now();
    const grace = this.mode === "online" ? ANSWER_GRACE_MS : 0;
    if (s.phase === "turn" && t >= s.turnEndsAt + grace) {
      this.apply({ type: "timeout", now: Math.max(t, s.turnEndsAt) });
    } else if (s.phase === "lostLife" && t >= s.interstitialEndsAt) {
      this.run(async () => {
        const next = await this.opts.source.next(this.state!.settings.topics, this.state!.usedPrompts);
        this.apply({ type: "interstitialEnd", now: this.now(), nextPromptId: next });
      });
    } else if (s.phase === "turn" && s.promptId) {
      const n = this.answerCounts.get(s.promptId);
      if (n === undefined) {
        const id = s.promptId;
        this.run(async () => void this.answerCounts.set(id, await this.opts.source.answerCount(id)));
      } else if (s.said.length >= n) {
        this.run(async () => {
          const next = await this.opts.source.next(this.state!.settings.topics, this.state!.usedPrompts);
          this.apply({ type: "exhausted", now: this.now(), nextPromptId: next });
        });
      }
    }
  }

  // ---------- host side ----------

  private hostAnswer(playerId: string, answerIdx: number, points = 0) {
    const s = this.state;
    if (!s || s.phase !== "turn") return;
    const t = this.now();
    const grace = this.mode === "online" ? ANSWER_GRACE_MS : 0;
    if (t > s.turnEndsAt + grace) return;
    this.apply({ type: "answer", playerId, answerIdx, now: Math.min(t, s.turnEndsAt), points });
  }

  private hostSkip(playerId: string, force: boolean) {
    if (this.state?.phase !== "lostLife") return;
    this.run(async () => {
      if (this.state?.phase !== "lostLife") return;
      const next = await this.opts.source.next(this.state.settings.topics, this.state.usedPrompts);
      this.apply({ type: "skip", playerId, now: this.now(), nextPromptId: next, force });
    });
  }

  private onIntent(from: string, intent: Intent) {
    if (!this.isHost || !this.state) return;
    switch (intent.type) {
      case "hello":
        this.apply({ type: "join", id: from, name: intent.name });
        this.broadcast(); // the newcomer needs the state even if they could not join
        return;
      case "answer":
        return this.hostAnswer(from, intent.answerIdx, typeof intent.points === "number" ? intent.points : 0);
      case "skip":
        return this.hostSkip(from, false);
      case "leave":
        return this.removePlayer(from);
    }
  }

  private removePlayer(id: string) {
    if (!this.state || !playerById(this.state, id)) return;
    this.run(async () => {
      const s = this.state!;
      const next = s.phase === "lostLife" ? await this.opts.source.next(s.settings.topics, s.usedPrompts) : undefined;
      this.apply({ type: "leave", id, now: this.now(), nextPromptId: next });
    });
  }

  private apply(a: PartyAction) {
    if (!this.state) return;
    const next = partyReducer(this.state, a);
    if (next === this.state) return;
    this.state = next;
    this.broadcast();
  }

  private broadcast() {
    this.persist();
    this.emit();
    if (this.mode === "online" && this.state) this.transport?.send("state", { state: this.state, at: this.now() } satisfies StateMsg);
  }

  /** Serialize async host work (prompt loading) so actions apply in order. */
  private run(job: () => Promise<void>) {
    this.queue.push(job);
    if (this.busy) return;
    this.busy = true;
    void (async () => {
      while (this.queue.length) {
        const j = this.queue.shift()!;
        try {
          await j();
        } catch (e) {
          console.error("party:", e);
        }
      }
      this.busy = false;
    })();
  }

  // ---------- everyone (online) ----------

  private wire() {
    const t = this.transport!;
    t.onMessage((event, payload) => {
      if (this.closed) return;
      if (event === "state") this.onState(payload as StateMsg);
      else if (event === "intent") {
        const m = payload as { from?: unknown; intent?: Intent };
        if (typeof m.from === "string" && m.intent && typeof m.intent.type === "string") this.onIntent(m.from, m.intent);
      }
    });
    t.onPresence((present) => {
      this.present = present;
      for (const id of present.keys()) this.absentSince.delete(id);
      this.emit();
    });
    void t.track(this.me!).then(() => {
      this.connectedAt = this.clock();
      const fresh = this.state && this.state.v === 0 && this.state.hostId === this.me!.id && !this.resumed;
      if (fresh) {
        this.connection = "open";
        this.broadcast();
      } else {
        this.helloAt = this.clock();
        this.hello();
      }
      this.emit();
    });
  }

  /** Ask the host for the state (and a seat, if the lobby is open). Retried until a state arrives. */
  hello(): void {
    this.intent({ type: "hello", name: this.me!.name });
  }

  private intent(intent: Intent) {
    this.transport?.send("intent", { from: this.me!.id, intent });
  }

  private onState(m: StateMsg) {
    if (!m?.state || typeof m.state.v !== "number") return;
    const cur = this.state;
    // Newer states win. While (re)connecting, an equal version is accepted too (it confirms our snapshot).
    if (cur && (m.state.v < cur.v || (m.state.v === cur.v && this.connection === "open"))) return;
    this.state = m.state;
    if (!this.me || m.state.hostId !== this.me.id) this.offset = m.at - this.clock();
    this.connection = "open";
    this.persist();
    this.emit();
  }

  private watchPresence() {
    const s = this.state!;
    const t = this.clock();
    for (const p of s.players) {
      if (p.left || this.present.has(p.id)) {
        this.absentSince.delete(p.id);
        continue;
      }
      if (!this.absentSince.has(p.id)) this.absentSince.set(p.id, t);
    }
    if (this.connection !== "open") return;
    const missing = (id: string) => t - (this.absentSince.get(id) ?? t);
    if (this.isHost) {
      for (const p of s.players) {
        if (p.left || p.id === this.me!.id) continue;
        const limit = s.phase === "lobby" ? LOBBY_GRACE_MS : GAME_GRACE_MS;
        if (this.absentSince.has(p.id) && missing(p.id) >= limit) {
          this.absentSince.delete(p.id);
          this.removePlayer(p.id);
        }
      }
      return;
    }
    // Host gone? The first present player in seating order takes over.
    if (!this.absentSince.has(s.hostId) || missing(s.hostId) < HOST_GRACE_MS) return;
    const heir = s.players.find((p) => !p.left && p.id !== s.hostId && this.present.has(p.id));
    if (heir?.id !== this.me!.id) return;
    let next = partyReducer(s, { type: "promoteHost", id: this.me!.id });
    if (next.phase !== "gameOver" && playerById(next, s.hostId)) {
      next = partyReducer(next, { type: "leave", id: s.hostId, now: this.now() });
    }
    this.state = next;
    this.absentSince.delete(s.hostId);
    this.broadcast();
  }

  private persist() {
    if (this.mode === "online" && this.me) this.opts.save?.({ me: this.me, state: this.state, offset: this.offset });
  }
  private emit() {
    this.rev++;
    for (const l of this.listeners) l();
  }
}

/** Seat summary for the UI. */
export const standing = (s: PartyState) => ({ alive: alivePlayers(s).length, total: s.players.filter((p) => !p.left).length });
