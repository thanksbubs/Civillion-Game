/** Online + same-screen party flow through the controller, over an in-memory transport with a fake clock. */
import { describe, expect, it } from "vitest";
import {
  ANSWER_GRACE_MS,
  GAME_GRACE_MS,
  HOST_GRACE_MS,
  PartyController,
  RESUME_WAIT_MS,
  type PromptSource,
  type Snapshot,
} from "../../src/app/party/controller.ts";
import { memoryHub } from "../../src/app/party/memoryTransport.ts";

const T0 = 1_700_000_000_000;

function setup(answerCount = 30) {
  let t = T0;
  const clock = () => t;
  const source: PromptSource = {
    next: async (_topics, used) => `p${used.length + 1}`,
    answerCount: async () => answerCount,
  };
  const saved = new Map<string, Snapshot>();
  const hub = memoryHub();
  const opts = (id: string) => ({ source, clock, save: (s: Snapshot) => void saved.set(id, s) });
  const all: PartyController[] = [];
  const flush = async () => {
    for (let i = 0; i < 20; i++) await Promise.resolve();
    await new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 20; i++) await Promise.resolve();
  };
  const tick = async (ms = 0) => {
    t += ms;
    for (const c of all) c.tick();
    await flush();
  };
  const host = (name = "Ada") => {
    const c = PartyController.host(hub.connect("ROOM"), { id: name.toLowerCase(), name }, { turnSeconds: 25, lives: 3, interstitialSeconds: 7 }, opts(name.toLowerCase()));
    all.push(c);
    return c;
  };
  const join = (name: string, resume?: Snapshot) => {
    const c = PartyController.join(hub.connect("ROOM"), { id: name.toLowerCase(), name }, opts(name.toLowerCase()), resume);
    all.push(c);
    return c;
  };
  const drop = async (c: PartyController) => {
    c.close();
    all.splice(all.indexOf(c), 1);
    await flush();
  };
  return { clock: () => t, flush, tick, host, join, drop, saved, hub };
}

async function threeInGame(answerCount = 30) {
  const env = setup(answerCount);
  const a = env.host("Ada");
  await env.flush();
  const b = env.join("Bea");
  const c = env.join("Cy");
  await env.flush();
  a.start();
  await env.flush();
  return { ...env, a, b, c };
}

describe("online party controller", () => {
  it("joiners get seats and everyone sees the same lobby", async () => {
    const env = setup();
    const a = env.host();
    await env.flush();
    const b = env.join("Bea");
    const c = env.join("Cy");
    await env.flush();
    for (const x of [a, b, c]) {
      expect(x.state?.players.map((p) => p.name)).toEqual(["Ada", "Bea", "Cy"]);
      expect(x.connection).toBe("open");
    }
    expect(a.isHost && !b.isHost && !c.isHost).toBe(true);
  });

  it("plays turns in seat order; only the turn player's answer counts; duplicates are ignored", async () => {
    const { a, b, c, flush } = await threeInGame();
    expect(b.state?.phase).toBe("turn");
    expect(b.state?.promptId).toBe("p1");
    expect(a.isMyTurn && !b.isMyTurn).toBe(true);
    c.answer(5); // not Cy's turn
    a.answer(0);
    await flush();
    expect(c.state?.said).toEqual([{ playerId: "ada", answerIdx: 0 }]);
    expect(b.isMyTurn).toBe(true);
    b.answer(0); // already said
    await flush();
    expect(a.state?.said).toHaveLength(1);
    b.answer(1);
    await flush();
    expect(a.state?.turnPlayerId).toBe("cy");
    expect(c.isMyTurn).toBe(true);
  });

  it("a timeout costs a hard hat; the lost-life screen advances when every other player is ready", async () => {
    const { a, b, c, tick, clock } = await threeInGame();
    await tick(25_000 + ANSWER_GRACE_MS);
    expect(c.state?.phase).toBe("lostLife");
    expect(c.state?.players.find((p) => p.id === "ada")?.lives).toBe(2);
    expect(b.state!.interstitialEndsAt - clock()).toBe(7000);
    b.skip();
    await tick();
    expect(a.state?.phase).toBe("lostLife");
    expect(c.state?.ready).toEqual(["bea"]);
    c.skip();
    await tick();
    expect(b.state?.phase).toBe("turn");
    expect(b.state?.promptId).toBe("p2");
    expect(b.state?.turnPlayerId).toBe("bea"); // the player after the one who lost the hat
  });

  it("the host's Skip advances everyone at once", async () => {
    const { a, b, tick } = await threeInGame();
    await tick(25_000 + ANSWER_GRACE_MS);
    a.skip();
    await tick();
    expect(b.state?.phase).toBe("turn");
    expect(b.state?.promptNo).toBe(2);
  });

  it("the lost-life screen ends on its own after 7 s", async () => {
    const { b, tick } = await threeInGame();
    await tick(25_000 + ANSWER_GRACE_MS);
    await tick(6_900);
    expect(b.state?.phase).toBe("lostLife");
    await tick(200);
    expect(b.state?.phase).toBe("turn");
  });

  it("an answer that arrives just after the deadline still counts (network grace), a late one doesn't", async () => {
    const { a, b, tick, flush } = await threeInGame();
    await tick(25_000 + ANSWER_GRACE_MS - 100);
    a.answer(3);
    await flush();
    expect(b.state?.said).toHaveLength(1);
    expect(b.state?.phase).toBe("turn");
    await tick(25_000 + ANSWER_GRACE_MS + 1);
    expect(b.state?.phase).toBe("lostLife");
    b.answer(4);
    await flush();
    expect(a.state?.said).toHaveLength(1);
  });

  it("plays down to a winner", async () => {
    const { a, b, c, tick } = await threeInGame();
    // Ada answers, then Bea and Cy keep timing out until they're out of hard hats.
    for (let round = 0; round < 12 && a.state?.phase !== "gameOver"; round++) {
      if (a.state?.phase === "turn" && a.state.turnPlayerId === "ada") {
        a.answer(a.state.said.length);
        await tick();
      }
      if (a.state?.phase === "turn") await tick(25_000 + ANSWER_GRACE_MS);
      if (a.state?.phase === "lostLife") {
        a.skip();
        await tick();
      }
    }
    for (const x of [a, b, c]) {
      expect(x.state?.phase).toBe("gameOver");
      expect(x.state?.winnerId).toBe("ada");
    }
    a.rematch();
    await tick();
    expect(c.state?.phase).toBe("turn");
    expect(c.state?.players.map((p) => p.lives)).toEqual([3, 3, 3]);
  });

  it("when every answer has been said, a new prompt comes up and nobody loses a hat", async () => {
    const { a, b, c, tick } = await threeInGame(3);
    a.answer(0);
    await tick();
    b.answer(1);
    await tick();
    c.answer(2);
    await tick();
    await tick();
    expect(a.state?.phase).toBe("turn");
    expect(a.state?.promptId).toBe("p2");
    expect(a.state?.players.every((p) => p.lives === 3)).toBe(true);
  });

  it("if the host's tab disappears, the next player takes over and the game carries on", async () => {
    const env = await threeInGame();
    const { a, b, c, tick, drop } = env;
    await drop(a);
    await tick();
    await tick(HOST_GRACE_MS);
    expect(b.isHost).toBe(true);
    expect(c.state?.hostId).toBe("bea");
    expect(c.state?.players.find((p) => p.id === "ada")?.left).toBe(true);
    expect(c.state?.turnPlayerId).toBe("bea"); // Ada's turn passed on
    await tick(25_000 + ANSWER_GRACE_MS);
    expect(c.state?.phase).toBe("lostLife"); // the new host runs the clock
    c.skip();
    await tick();
    // Only Cy needs to be ready now (Bea is host): the vote passes.
    expect(c.state?.phase).toBe("turn");
  });

  it("a host who leaves on purpose hands over at once", async () => {
    const { a, b, c, flush } = await threeInGame();
    a.leave();
    await flush();
    expect(b.isHost).toBe(true);
    expect(c.state?.hostId).toBe("bea");
    expect(c.state?.players.find((p) => p.id === "ada")?.left).toBe(true);
  });

  it("a player whose tab closes is dropped after a grace period", async () => {
    const { a, c, tick, drop } = await threeInGame();
    await drop(c);
    await tick();
    await tick(GAME_GRACE_MS - 1000);
    expect(a.state?.players.find((p) => p.id === "cy")?.left).toBeFalsy();
    await tick(1000);
    expect(a.state?.players.find((p) => p.id === "cy")?.left).toBe(true);
  });

  it("someone arriving mid-game watches instead of joining", async () => {
    const env = await threeInGame();
    const d = env.join("Dee");
    await env.flush();
    expect(d.state?.phase).toBe("turn");
    expect(d.inGame).toBe(false);
    expect(d.state?.players).toHaveLength(3);
  });

  it("a player who reloads resumes their seat", async () => {
    const env = await threeInGame();
    const { a, b, flush, saved, drop, tick } = env;
    a.answer(0);
    await flush();
    const snap = saved.get("bea")!;
    await drop(b);
    await tick();
    const b2 = env.join("Bea", snap);
    await env.flush();
    expect(b2.connection).toBe("open");
    expect(b2.isMyTurn).toBe(true);
    b2.answer(7);
    await flush();
    expect(a.state?.said.map((x) => x.answerIdx)).toEqual([0, 7]);
  });

  it("a host who reloads before anyone takes over keeps hosting", async () => {
    const env = await threeInGame();
    const { a, c, saved, drop, tick } = env;
    const snap = saved.get("ada")!;
    await drop(a);
    await tick(1000);
    const a2 = env.join("Ada", snap);
    await env.flush();
    expect(a2.isHost).toBe(false); // waiting to hear from the room first
    await tick(RESUME_WAIT_MS);
    expect(a2.isHost).toBe(true);
    await tick(HOST_GRACE_MS);
    expect(c.state?.hostId).toBe("ada");
  });

  it("a host who reloads after a takeover rejoins as a watcher, without undoing it", async () => {
    const env = await threeInGame();
    const { a, b, c, saved, drop, tick } = env;
    const snap = saved.get("ada")!;
    await drop(a);
    await tick();
    await tick(HOST_GRACE_MS);
    expect(b.isHost).toBe(true);
    const a2 = env.join("Ada", snap);
    await env.flush();
    await tick(RESUME_WAIT_MS);
    expect(a2.isHost).toBe(false);
    expect(a2.state?.hostId).toBe("bea");
    expect(c.state?.hostId).toBe("bea");
  });
});

describe("same-screen party", () => {
  it("the device answers for whoever's turn it is and Skip always advances", async () => {
    let t = T0;
    const c = PartyController.local(["Ada", "Bea"], { turnSeconds: 25 }, {
      clock: () => t,
      source: { next: async (_x, used) => `p${used.length + 1}`, answerCount: async () => 30 },
    });
    const flush = () => new Promise((r) => setTimeout(r, 0));
    expect(c.isHost).toBe(true);
    c.start();
    await flush();
    expect(c.state?.phase).toBe("turn");
    expect(c.actingId).toBe("p1");
    c.answer(2);
    expect(c.state?.turnPlayerId).toBe("p2");
    expect(c.actingId).toBe("p2");
    t += 25_000;
    c.tick();
    expect(c.state?.phase).toBe("lostLife");
    expect(c.state?.players[1]!.lives).toBe(2);
    c.skip();
    await flush();
    expect(c.state?.phase).toBe("turn");
  });
});
