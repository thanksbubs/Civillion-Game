/** Server-scored daily (src/server/daily.ts) against the real content bank and an in-memory store. */
import { beforeEach, describe, expect, test } from "vitest";
import { loadPrompts } from "../../scripts/lib/content.ts";
import { DailyError, handleDaily, parseDailyRequest, MAX_GUESSES_PER_PROMPT, type DailyDeps } from "../../src/server/daily.ts";
import { MemoryStore } from "../../src/server/stores.ts";
import { createScheduler } from "../../src/engine/schedule.ts";
import { toMeta } from "../../scripts/lib/content.ts";
import type {
  DailyFinishResponse,
  DailyOpenResponse,
  DailyRequest,
  DailyStartResponse,
  GuessResult,
} from "../../src/engine/protocol.ts";
import type { Prompt } from "../../src/engine/types.ts";
import type { JudgeOutcome } from "../../src/server/judge.ts";

const PROMPTS = loadPrompts();
const BY_ID = new Map(PROMPTS.map((p) => [p.id, p]));
const EPOCH = "2026-12-15";
const DAY = "2026-12-20";
const NOON_ET = Date.parse("2026-12-20T17:00:00Z");

let t = NOON_ET;
let store: MemoryStore;
let deps: DailyDeps;
let judgeCalls: string[];

const call = <T>(user: string, req: DailyRequest) => handleDaily(deps, user, req) as Promise<T>;
const startR = (u = "u1") => call<DailyStartResponse>(u, { action: "start" });
const openR = (i: number, u = "u1") => call<DailyOpenResponse>(u, { action: "open", dateKey: DAY, index: i });
const guessR = (i: number, text: string, u = "u1") => call<GuessResult>(u, { action: "guess", dateKey: DAY, index: i, text });
const finishR = (u = "u1") => call<DailyFinishResponse>(u, { action: "finish", dateKey: DAY });

async function promptAt(i: number, u = "u1"): Promise<Prompt> {
  const s = await startR(u);
  if (s.status === "unavailable") throw new Error("unavailable");
  return BY_ID.get(s.prompts[i]!.id)!;
}
const nameOfTier = (p: Prompt, tier: number) => p.answers.find((a) => a.tier === tier)!.name;

beforeEach(() => {
  t = NOON_ET;
  store = new MemoryStore();
  judgeCalls = [];
  deps = { store, content: { fingerprint: "test", prompts: PROMPTS }, epoch: EPOCH, now: () => t };
});

describe("start", () => {
  test("serves the scheduled prompts without answers", async () => {
    const s = await startR();
    expect(s.status).toBe("playing");
    if (s.status !== "playing") return;
    const expected = createScheduler(PROMPTS.map(toMeta), { epoch: EPOCH }).day(DAY).map((m) => m.id);
    expect(s.prompts.map((p) => p.id)).toEqual(expected);
    expect(s.dailyNo).toBe(6);
    expect(s.resumeAt).toBe(0);
    const json = JSON.stringify(s);
    expect(json).not.toMatch(/"answers"|"aliases"|"tier":\s*[0-5]/);
    // No rare answer leaks (unless the word is literally in the prompt text).
    for (const p of s.prompts) {
      const full = BY_ID.get(p.id)!;
      for (const a of full.answers.filter((a) => a.tier >= 4 && !full.text.toLowerCase().includes(a.name.toLowerCase())))
        expect(json.toLowerCase()).not.toContain(`"${a.name.toLowerCase()}"`);
    }
  });

  test("is stable per day and the same for every player", async () => {
    const a = await startR("u1");
    const b = await startR("u1");
    const c = await startR("u2");
    expect(a).toEqual(b);
    if (a.status !== "playing" || c.status !== "playing") throw new Error();
    expect(c.prompts).toEqual(a.prompts);
  });

  test("before the epoch there is no daily", async () => {
    t = Date.parse("2026-12-10T17:00:00Z");
    expect(await startR()).toEqual({ status: "unavailable", reason: "before-epoch" });
  });

  test("the day follows America/New_York (11:30 pm ET is still the same day)", async () => {
    t = Date.parse("2026-12-21T04:30:00Z");
    const s = await startR();
    expect(s.status === "playing" && s.dateKey).toBe(DAY);
  });
});

describe("guessing", () => {
  test("a listed answer settles the prompt with its tier; later guesses are closed", async () => {
    const p = await promptAt(0);
    await openR(0);
    expect(await guessR(0, "zzqx nonsense")).toEqual({ kind: "none" });
    const name = nameOfTier(p, 3);
    expect(await guessR(0, name)).toEqual({ kind: "match", name, tier: 3 });
    expect(await guessR(0, nameOfTier(p, 5))).toEqual({ kind: "closed" });
  });

  test("the server clock closes a prompt after 25 s + 2 s grace", async () => {
    const p = await promptAt(1);
    await openR(1);
    t += 26_500;
    expect((await guessR(1, nameOfTier(p, 0))).kind).toBe("match");
    await openR(2);
    t += 27_001;
    const q = await promptAt(2);
    expect(await guessR(2, nameOfTier(q, 0))).toEqual({ kind: "closed" });
  });

  test("reopening after a reload keeps the original clock", async () => {
    await startR();
    expect(await openR(0)).toEqual({ remainingMs: 25_000 });
    t += 20_000;
    expect(await openR(0)).toEqual({ remainingMs: 5_000 });
    t += 10_000;
    const s = await startR();
    expect(s.status === "playing" && s.resumeAt).toBe(1);
    expect(await openR(0)).toEqual({ remainingMs: 0 });
  });

  test("opening a later prompt forfeits earlier open ones; guessing opens an unopened prompt", async () => {
    const p0 = await promptAt(0);
    await openR(0);
    await openR(1);
    expect(await guessR(0, nameOfTier(p0, 0))).toEqual({ kind: "closed" });
    const p3 = await promptAt(3);
    expect((await guessR(3, nameOfTier(p3, 1))).kind).toBe("match"); // 2 is forfeited
    const s = await startR();
    if (s.status !== "playing") throw new Error();
    expect(s.items.map((i) => i.settled)).toEqual([true, true, true, true, false, false, false]);
    expect(s.resumeAt).toBe(4);
  });

  test("vague and empty guesses are reported, not settled", async () => {
    await startR();
    await openR(0);
    expect(await guessR(0, "   ")).toEqual({ kind: "empty" });
    expect((await guessR(0, "the")).kind).toMatch(/vague|none|empty/);
    const s = await startR();
    expect(s.status === "playing" && s.items[0]!.settled).toBe(false);
  });

  test("guesses per prompt are capped", async () => {
    const p = await promptAt(0);
    await openR(0);
    for (let i = 0; i < MAX_GUESSES_PER_PROMPT; i++) await guessR(0, `nonsense ${i}`);
    expect(await guessR(0, nameOfTier(p, 0))).toEqual({ kind: "none" });
  });

  test("retries when another request wins the race", async () => {
    const p = await promptAt(0);
    await openR(0);
    const real = store.update.bind(store);
    let fails = 2;
    store.update = async (s, rev) => (fails-- > 0 ? false : real(s, rev));
    expect((await guessR(0, nameOfTier(p, 2))).kind).toBe("match");
  });
});

describe("finish and reveal", () => {
  test("answers stay locked until the round is finished", async () => {
    await startR();
    await expect(call("u1", { action: "reveal", dateKey: DAY })).rejects.toMatchObject({ status: 403 });
  });

  test("finish scores the round, saves it once, and unlocks answers", async () => {
    const tiers = [0, 2, 5];
    for (const [i, tier] of tiers.entries()) {
      const p = await promptAt(i);
      await openR(i);
      await guessR(i, nameOfTier(p, tier));
      t += 3_000;
    }
    const f = await finishR();
    expect(f.result).toEqual({ points: 10 + 30 + 100, tiers: [0, 2, 5, -1, -1, -1, -1] });
    expect(f.reveal).toHaveLength(7);
    expect(f.reveal[0]!.answers.length).toBeGreaterThan(14);
    const saved = store.results.get(`u1|${DAY}`)!;
    expect(saved.result.points).toBe(140);
    expect(saved.items[1]).toMatchObject({ tier: 2, points: 30 });
    // Idempotent, and the round is over for good
    expect((await finishR()).result).toEqual(f.result);
    await expect(openR(4)).rejects.toMatchObject({ status: 409 });
    await expect(guessR(4, "anything")).rejects.toMatchObject({ status: 409 });
    const s = await startR();
    expect(s.status).toBe("finished");
    if (s.status === "finished") expect(s.result.points).toBe(140);
    const r = await call<{ reveal: unknown[]; result: unknown }>("u1", { action: "reveal", dateKey: DAY });
    expect(r.reveal).toHaveLength(7);
    expect(r.result).toEqual(f.result);
  });

  test("past days reveal for anyone; future days never", async () => {
    const r = await call<{ reveal: { id: string }[] }>("u9", { action: "reveal", dateKey: "2026-12-16" });
    expect(r.reveal.map((x) => x.id)).toEqual(
      createScheduler(PROMPTS.map(toMeta), { epoch: EPOCH }).day("2026-12-16").map((m) => m.id),
    );
    await expect(call("u9", { action: "reveal", dateKey: "2026-12-21" })).rejects.toMatchObject({ status: 403 });
    await expect(call("u9", { action: "reveal", dateKey: "2026-12-01" })).rejects.toMatchObject({ status: 403 });
  });

  test("actions on a day without a session fail cleanly", async () => {
    await expect(openR(0)).rejects.toMatchObject({ status: 404, code: "no_session" });
  });
});

describe("judge", () => {
  function withJudge(outcome: JudgeOutcome, delayMs = 0) {
    deps.judge = async (_u, prompt, text) => {
      judgeCalls.push(`${prompt.id}:${text}`);
      t += delayMs;
      return outcome;
    };
  }

  test("runs only on 'not on our list' guesses and marks the answer judged", async () => {
    withJudge({ kind: "match", name: "Something unlisted", tier: 2, answerIdx: null, source: "model" });
    const p = await promptAt(0);
    await openR(0);
    expect(await guessR(0, "")).toEqual({ kind: "empty" });
    expect(judgeCalls).toEqual([]);
    expect(await guessR(0, "zzqx unlisted thing")).toEqual({
      kind: "match",
      name: "Something unlisted",
      tier: 2,
      judged: true,
    });
    expect(judgeCalls).toEqual([`${p.id}:zzqx unlisted thing`]);
    const f = await finishR();
    expect(f.items[0]).toMatchObject({ judged: true, tier: 2 });
    expect(store.results.get(`u1|${DAY}`)!.items[0]!.judged).toBe(true);
  });

  test("a rejection reads as not on our list", async () => {
    withJudge({ kind: "none", reason: "rejected" });
    await startR();
    await openR(0);
    expect(await guessR(0, "zzqx unlisted thing")).toEqual({ kind: "none" });
  });

  test("a verdict for a guess sent after the window is ignored", async () => {
    withJudge({ kind: "match", name: "Late", tier: 2, answerIdx: null, source: "model" });
    await startR();
    await openR(0);
    t += 28_000;
    expect(await guessR(0, "zzqx unlisted thing")).toEqual({ kind: "closed" });
    expect(judgeCalls).toEqual([]);
  });
});

describe("parseDailyRequest", () => {
  test("accepts valid requests and trims long guesses", () => {
    expect(parseDailyRequest({ action: "start" })).toEqual({ action: "start" });
    const g = parseDailyRequest({ action: "guess", dateKey: DAY, index: 2, text: "x".repeat(500) });
    expect(g.action === "guess" && g.text.length).toBe(80);
  });
  test.each([
    null,
    "start",
    { action: "nope" },
    { action: "open", dateKey: "12/20/2026", index: 0 },
    { action: "open", dateKey: DAY, index: -1 },
    { action: "open", dateKey: DAY, index: 1.5 },
    { action: "guess", dateKey: DAY, index: 0, text: 5 },
  ])("rejects %j", (body) => {
    expect(() => parseDailyRequest(body)).toThrow(DailyError);
  });
});
