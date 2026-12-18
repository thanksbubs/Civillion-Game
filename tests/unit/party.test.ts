import { describe, expect, it } from "vitest";
import {
  allReady,
  alivePlayers,
  newParty,
  partyReducer,
  type PartyAction,
  type PartyState,
} from "../../src/engine/party.ts";

const T0 = 1_000_000;
const run = (s: PartyState, ...actions: PartyAction[]) => actions.reduce(partyReducer, s);
function threePlayers(): PartyState {
  return run(
    newParty("host", "Ada"),
    { type: "join", id: "p2", name: "Bea" },
    { type: "join", id: "p3", name: "Cy" },
    { type: "start", now: T0, promptId: "p-1" },
  );
}

describe("Hard Hat Party reducer", () => {
  it("needs two players to start", () => {
    const s = partyReducer(newParty("host", "Ada"), { type: "start", now: T0, promptId: "p-1" });
    expect(s.phase).toBe("lobby");
  });
  it("starts with everyone at 3 hard hats on the first player's turn", () => {
    const s = threePlayers();
    expect(s.phase).toBe("turn");
    expect(s.players.map((p) => p.lives)).toEqual([3, 3, 3]);
    expect(s.turnPlayerId).toBe("host");
    expect(s.turnEndsAt).toBe(T0 + 25_000);
  });
  it("passes the turn on a valid answer and ignores answers out of turn", () => {
    let s = threePlayers();
    s = partyReducer(s, { type: "answer", playerId: "p2", answerIdx: 0, now: T0 + 1000 });
    expect(s.said).toHaveLength(0);
    s = partyReducer(s, { type: "answer", playerId: "host", answerIdx: 0, now: T0 + 1000 });
    expect(s.turnPlayerId).toBe("p2");
    expect(s.turnEndsAt).toBe(T0 + 26_000);
  });
  it("builds each player's tower from their answers' points, clamped, and resets on rematch", () => {
    let s = threePlayers();
    expect(s.players.map((p) => p.points)).toEqual([0, 0, 0]);
    s = partyReducer(s, { type: "answer", playerId: "host", answerIdx: 0, now: T0 + 1000, points: 60 });
    s = partyReducer(s, { type: "answer", playerId: "p2", answerIdx: 1, now: T0 + 2000, points: 9999 });
    s = partyReducer(s, { type: "answer", playerId: "p3", answerIdx: 2, now: T0 + 3000 });
    expect(s.players.map((p) => p.points)).toEqual([60, 100, 0]);
    const again = partyReducer({ ...s, phase: "gameOver" }, { type: "rematch", now: T0 + 99_000, promptId: "p-9" });
    expect(again.players.map((p) => p.points)).toEqual([0, 0, 0]);
  });
  it("doesn't count duplicates of answers already given", () => {
    let s = threePlayers();
    s = partyReducer(s, { type: "answer", playerId: "host", answerIdx: 4, now: T0 + 1000 });
    const before = s;
    s = partyReducer(s, { type: "answer", playerId: "p2", answerIdx: 4, now: T0 + 2000 });
    expect(s).toBe(before);
  });
  it("costs a hard hat on timeout and shows the interstitial", () => {
    let s = threePlayers();
    s = partyReducer(s, { type: "timeout", now: T0 + 10_000 }); // too early
    expect(s.phase).toBe("turn");
    s = partyReducer(s, { type: "timeout", now: T0 + 25_000 });
    expect(s.phase).toBe("lostLife");
    expect(s.players[0]!.lives).toBe(2);
    expect(s.lastLoserId).toBe("host");
    expect(s.interstitialEndsAt).toBe(T0 + 32_000);
  });
  it("host Skip advances everyone; other players' Skip is a ready vote", () => {
    let s = run(threePlayers(), { type: "timeout", now: T0 + 25_000 });
    s = partyReducer(s, { type: "skip", playerId: "p2", now: T0 + 26_000, nextPromptId: "p-2" });
    expect(s.phase).toBe("lostLife");
    expect(s.ready).toEqual(["p2"]);
    expect(allReady(s)).toBe(false);
    const viaHost = partyReducer(s, { type: "skip", playerId: "host", now: T0 + 26_500, nextPromptId: "p-2" });
    expect(viaHost.phase).toBe("turn");
    expect(viaHost.promptId).toBe("p-2");
    const viaVotes = partyReducer(s, { type: "skip", playerId: "p3", now: T0 + 27_000, nextPromptId: "p-2" });
    expect(viaVotes.phase).toBe("turn");
    expect(viaVotes.said).toEqual([]);
    expect(viaVotes.turnPlayerId).toBe("p2"); // the player after the one who lost a hat
  });
  it("advances on its own when the 7 s interstitial ends", () => {
    let s = run(threePlayers(), { type: "timeout", now: T0 + 25_000 });
    s = partyReducer(s, { type: "interstitialEnd", now: T0 + 31_000, nextPromptId: "p-2" });
    expect(s.phase).toBe("lostLife");
    s = partyReducer(s, { type: "interstitialEnd", now: T0 + 32_000, nextPromptId: "p-2" });
    expect(s.phase).toBe("turn");
  });
  it("ends with the last engineer standing", () => {
    let s = run(
      newParty("host", "Ada", { lives: 1 }),
      { type: "join", id: "p2", name: "Bea" },
      { type: "start", now: T0, promptId: "p-1" },
    );
    s = partyReducer(s, { type: "answer", playerId: "host", answerIdx: 0, now: T0 + 1000 });
    s = partyReducer(s, { type: "timeout", now: T0 + 26_000 });
    expect(s.phase).toBe("gameOver");
    expect(s.winnerId).toBe("host");
    expect(s.promptId).toBe("p-1"); // the last prompt stays for the game-over lists
    expect(alivePlayers(s).map((p) => p.id)).toEqual(["host"]);
  });
  it("skips players who are out", () => {
    let s = run(
      newParty("host", "Ada", { lives: 1 }),
      { type: "join", id: "p2", name: "Bea" },
      { type: "join", id: "p3", name: "Cy" },
      { type: "start", now: T0, promptId: "a" },
    );
    s = run(
      s,
      { type: "timeout", now: T0 + 25_000 },
      { type: "skip", playerId: "host", now: T0 + 26_000, nextPromptId: "b" },
    );
    expect(s.players[0]!.lives).toBe(0);
    expect(s.turnPlayerId).toBe("p2");
    s = partyReducer(s, { type: "answer", playerId: "p2", answerIdx: 1, now: T0 + 27_000 });
    expect(s.turnPlayerId).toBe("p3");
    s = partyReducer(s, { type: "answer", playerId: "p3", answerIdx: 2, now: T0 + 28_000 });
    expect(s.turnPlayerId).toBe("p2");
  });
  it("handles a player leaving mid-game", () => {
    let s = threePlayers();
    s = partyReducer(s, { type: "leave", id: "host", now: T0 + 5000 });
    expect(s.turnPlayerId).toBe("p2");
    s = partyReducer(s, { type: "promoteHost", id: "p2" });
    expect(s.hostId).toBe("p2");
    s = partyReducer(s, { type: "leave", id: "p3", now: T0 + 6000 });
    expect(s.phase).toBe("gameOver");
    expect(s.winnerId).toBe("p2");
  });
  it("starts a fresh prompt without losing a hat when every answer is said", () => {
    const s = partyReducer(threePlayers(), { type: "exhausted", now: T0 + 3000, nextPromptId: "p-2" });
    expect(s.promptId).toBe("p-2");
    expect(s.players.every((p) => p.lives === 3)).toBe(true);
  });
  it("supports a rematch", () => {
    let s = run(
      newParty("host", "Ada", { lives: 1 }),
      { type: "join", id: "p2", name: "Bea" },
      { type: "start", now: T0, promptId: "a" },
    );
    s = run(s, { type: "timeout", now: T0 + 25_000 }, { type: "rematch", now: T0 + 40_000, promptId: "c" });
    expect(s.phase).toBe("turn");
    expect(s.players.every((p) => p.lives === 1)).toBe(true);
    expect(s.v).toBeGreaterThan(0);
  });
});
