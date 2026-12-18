/**
 * Hard Hat Party: last engineer standing. A pure reducer shared by same-screen play and online rooms
 * (where the host runs it and broadcasts state). Callers do the answer matching and choose the next prompt,
 * so this stays deterministic and testable. Times are epoch milliseconds passed in by the caller.
 */
import type { TopicId } from "./types.ts";

export interface PartySettings {
  lives: number;
  turnSeconds: number;
  interstitialSeconds: number;
  topics: TopicId[];
}
export const DEFAULT_PARTY: PartySettings = { lives: 3, turnSeconds: 25, interstitialSeconds: 7, topics: [] };
export const MAX_PLAYERS = 8;

export interface PartyPlayer {
  id: string;
  name: string;
  lives: number;
  left?: boolean;
  /** Points from this game's answers: each player's tower on the party stage (1 pt = 4 ft). */
  points?: number;
}

export type PartyPhase = "lobby" | "turn" | "lostLife" | "gameOver";

export interface PartyState {
  /** Increments on every accepted action; clients ignore stale states. */
  v: number;
  phase: PartyPhase;
  settings: PartySettings;
  hostId: string;
  players: PartyPlayer[];
  promptId: string | null;
  promptNo: number;
  usedPrompts: string[];
  said: { playerId: string; answerIdx: number }[];
  turnPlayerId: string | null;
  turnEndsAt: number;
  interstitialEndsAt: number;
  lastLoserId: string | null;
  /** Non-host players who pressed Skip on the interstitial. */
  ready: string[];
  winnerId: string | null;
}

export type PartyAction =
  | { type: "join"; id: string; name: string }
  | { type: "leave"; id: string; now: number; nextPromptId?: string }
  | { type: "settings"; settings: Partial<PartySettings> }
  | { type: "start"; now: number; promptId: string }
  | { type: "answer"; playerId: string; answerIdx: number; now: number; points?: number }
  | { type: "timeout"; now: number }
  | { type: "skip"; playerId: string; now: number; nextPromptId: string; force?: boolean }
  | { type: "interstitialEnd"; now: number; nextPromptId: string }
  | { type: "exhausted"; now: number; nextPromptId: string }
  | { type: "rematch"; now: number; promptId: string }
  | { type: "promoteHost"; id: string };

export function newParty(hostId: string, hostName: string, settings: Partial<PartySettings> = {}): PartyState {
  const s = { ...DEFAULT_PARTY, ...settings };
  return {
    v: 0,
    phase: "lobby",
    settings: s,
    hostId,
    players: [{ id: hostId, name: hostName, lives: s.lives }],
    promptId: null,
    promptNo: 0,
    usedPrompts: [],
    said: [],
    turnPlayerId: null,
    turnEndsAt: 0,
    interstitialEndsAt: 0,
    lastLoserId: null,
    ready: [],
    winnerId: null,
  };
}

export const isAlive = (p: PartyPlayer): boolean => p.lives > 0 && !p.left;
export const alivePlayers = (s: PartyState): PartyPlayer[] => s.players.filter(isAlive);
export const saidSet = (s: PartyState): Set<number> => new Set(s.said.map((x) => x.answerIdx));
export const playerById = (s: PartyState, id: string | null): PartyPlayer | undefined =>
  s.players.find((p) => p.id === id);

/** Next living player after `fromId` in seating order (wraps). */
export function nextAlive(s: PartyState, fromId: string | null): string | null {
  const n = s.players.length;
  if (!n) return null;
  const start = Math.max(
    0,
    s.players.findIndex((p) => p.id === fromId),
  );
  for (let k = 1; k <= n; k++) {
    const p = s.players[(start + k) % n]!;
    if (isAlive(p)) return p.id;
  }
  return null;
}

function bump(s: PartyState, patch: Partial<PartyState>): PartyState {
  return { ...s, ...patch, v: s.v + 1 };
}

function newPrompt(s: PartyState, promptId: string, now: number, firstId: string | null): PartyState {
  return bump(s, {
    phase: "turn",
    promptId,
    promptNo: s.promptNo + 1,
    usedPrompts: [...s.usedPrompts, promptId],
    said: [],
    ready: [],
    turnPlayerId: firstId,
    turnEndsAt: now + s.settings.turnSeconds * 1000,
    interstitialEndsAt: 0,
  });
}

/** After a lost life: the player after the loser starts the next prompt. */
function advanceAfterLoss(s: PartyState, now: number, nextPromptId: string): PartyState {
  const loser = playerById(s, s.lastLoserId);
  const first = loser && isAlive(loser) ? nextAlive(s, loser.id) : nextAlive(s, s.lastLoserId);
  return newPrompt(s, nextPromptId, now, first);
}

function checkGameOver(s: PartyState): PartyState {
  const alive = alivePlayers(s);
  if (s.phase !== "lobby" && alive.length <= 1) {
    return { ...s, phase: "gameOver", winnerId: alive[0]?.id ?? null, turnPlayerId: null, ready: [] };
  }
  return s;
}

export function partyReducer(s: PartyState, a: PartyAction): PartyState {
  switch (a.type) {
    case "join": {
      if (s.phase !== "lobby" || s.players.some((p) => p.id === a.id) || s.players.length >= MAX_PLAYERS) return s;
      const name = a.name.trim().slice(0, 20) || `Player ${s.players.length + 1}`;
      return bump(s, { players: [...s.players, { id: a.id, name, lives: s.settings.lives }] });
    }
    case "leave": {
      if (!s.players.some((p) => p.id === a.id)) return s;
      if (s.phase === "lobby") {
        const players = s.players.filter((p) => p.id !== a.id);
        return bump(s, { players, hostId: s.hostId === a.id ? (players[0]?.id ?? s.hostId) : s.hostId });
      }
      let next = bump(s, {
        players: s.players.map((p) => (p.id === a.id ? { ...p, left: true } : p)),
        ready: s.ready.filter((id) => id !== a.id),
      });
      next = checkGameOver(next);
      if (next.phase === "turn" && s.turnPlayerId === a.id) {
        next = { ...next, turnPlayerId: nextAlive(next, a.id), turnEndsAt: a.now + s.settings.turnSeconds * 1000 };
      }
      if (next.phase === "lostLife" && a.nextPromptId && allReady(next))
        next = advanceAfterLoss(next, a.now, a.nextPromptId);
      return next;
    }
    case "settings": {
      if (s.phase !== "lobby") return s;
      const settings = { ...s.settings, ...a.settings };
      return bump(s, { settings, players: s.players.map((p) => ({ ...p, lives: settings.lives })) });
    }
    case "start": {
      if (s.phase !== "lobby" || s.players.length < 2) return s;
      const players = s.players.map((p) => ({ ...p, points: 0 }));
      return newPrompt(bump(s, { players, usedPrompts: [], promptNo: 0 }), a.promptId, a.now, s.players[0]!.id);
    }
    case "answer": {
      if (s.phase !== "turn" || s.turnPlayerId !== a.playerId) return s;
      if (a.now > s.turnEndsAt) return s;
      if (s.said.some((x) => x.answerIdx === a.answerIdx)) return s; // duplicates don't count
      const said = [...s.said, { playerId: a.playerId, answerIdx: a.answerIdx }];
      // a tier's points (10–100), from the answering player's matcher; clamped so a bad client can't run away
      const pts = Math.max(0, Math.min(100, Math.round(a.points ?? 0)));
      const players = s.players.map((p) => (p.id === a.playerId ? { ...p, points: (p.points ?? 0) + pts } : p));
      return bump(s, {
        said,
        players,
        turnPlayerId: nextAlive(s, a.playerId),
        turnEndsAt: a.now + s.settings.turnSeconds * 1000,
      });
    }
    case "timeout": {
      if (s.phase !== "turn" || a.now < s.turnEndsAt) return s;
      const loserId = s.turnPlayerId;
      const players = s.players.map((p) => (p.id === loserId ? { ...p, lives: Math.max(0, p.lives - 1) } : p));
      const next = bump(s, {
        players,
        phase: "lostLife",
        lastLoserId: loserId,
        ready: [],
        interstitialEndsAt: a.now + s.settings.interstitialSeconds * 1000,
      });
      return checkGameOver(next);
    }
    case "skip": {
      if (s.phase !== "lostLife") return s;
      if (a.force || a.playerId === s.hostId) return advanceAfterLoss(s, a.now, a.nextPromptId);
      if (!s.players.some((p) => p.id === a.playerId) || s.ready.includes(a.playerId)) return s;
      const next = bump(s, { ready: [...s.ready, a.playerId] });
      return allReady(next) ? advanceAfterLoss(next, a.now, a.nextPromptId) : next;
    }
    case "interstitialEnd": {
      if (s.phase !== "lostLife" || a.now < s.interstitialEndsAt) return s;
      return advanceAfterLoss(s, a.now, a.nextPromptId);
    }
    case "exhausted": {
      // Every answer has been said: new prompt, nobody loses a life.
      if (s.phase !== "turn") return s;
      return newPrompt(s, a.nextPromptId, a.now, s.turnPlayerId);
    }
    case "rematch": {
      if (s.phase !== "gameOver") return s;
      const players = s.players.filter((p) => !p.left).map((p) => ({ ...p, lives: s.settings.lives, points: 0 }));
      if (players.length < 2) return s;
      return newPrompt(
        bump(s, { players, usedPrompts: [], promptNo: 0, winnerId: null, lastLoserId: null }),
        a.promptId,
        a.now,
        players[0]!.id,
      );
    }
    case "promoteHost": {
      const p = playerById(s, a.id);
      if (!p || p.left) return s;
      return bump(s, { hostId: a.id });
    }
  }
}

/** Everyone still in (except the host, whose Skip advances on its own) has pressed Skip. */
export function allReady(s: PartyState): boolean {
  const need = alivePlayers(s).filter((p) => p.id !== s.hostId);
  return need.length > 0 && need.every((p) => s.ready.includes(p.id));
}
