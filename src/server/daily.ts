/**
 * Server-scored daily. Pure logic behind the `daily` Edge Function; storage, clock, content and the
 * optional judge are injected, so it runs unchanged in Deno (production) and Node (tests).
 *
 * Rules enforced here (the client is never trusted):
 * - one scored attempt per player per America/New_York day; prompts come from the shared schedule
 * - each prompt has a server clock: SECONDS_PER_PROMPT + GRACE_SECONDS from when it was first opened;
 *   reopening (e.g. after a reload) never restarts it
 * - one accepted answer per prompt; the first match settles it
 * - answers are returned only after the round is finished (or for a past day)
 */
import { compilePrompt, match, type CompiledPrompt } from "../engine/match.ts";
import { dailyNumber, dateKey as etDateKey, isDateKey } from "../engine/dates.ts";
import { createScheduler, indexFingerprint, type Scheduler } from "../engine/schedule.ts";
import { GRACE_SECONDS, SECONDS_PER_PROMPT, pointsFor } from "../engine/scoring.ts";
import type { Prompt, PromptMeta, Tier } from "../engine/types.ts";
import type {
  DailyFinishResponse,
  DailyOpenResponse,
  DailyRequest,
  DailyResultSummary,
  DailyStartResponse,
  GuessResult,
  PublicItem,
  RevealPrompt,
  RoundPrompt,
} from "../engine/protocol.ts";
import type { JudgeOutcome } from "./judge.ts";

export const MAX_GUESSES_PER_PROMPT = 40;
export const MAX_GUESS_CHARS = 80;
const WINDOW_MS = (SECONDS_PER_PROMPT + GRACE_SECONDS) * 1000;
const PROMPT_MS = SECONDS_PER_PROMPT * 1000;

export interface DailyItem {
  openedAt: number | null;
  settledAt: number | null;
  answerIdx: number | null;
  name: string | null;
  tier: Tier | null;
  typed: string | null;
  judged: boolean;
  guesses: number;
}

export interface DailySession {
  userId: string;
  dateKey: string;
  dailyNo: number;
  contentFp: string;
  promptIds: string[];
  items: DailyItem[];
  startedAt: number;
  finishedAt: number | null;
  rev: number;
}

export interface RoundItemRecord {
  promptId: string;
  topic: string;
  fe: string[];
  typed: string | null;
  answerName: string | null;
  tier: Tier | null;
  points: number;
  judged?: boolean;
}

export interface DailyStore {
  get(userId: string, dateKey: string): Promise<DailySession | null>;
  /** Insert; if a session already exists for (user, day), return that one instead. */
  create(s: DailySession): Promise<DailySession>;
  /** Write `s` only if the stored rev is still `expectedRev` (stored rev becomes expectedRev + 1). */
  update(s: DailySession, expectedRev: number): Promise<boolean>;
  /** Idempotent: daily_results row + the ranked user_rounds record. */
  saveResult(s: DailySession, result: DailyResultSummary, items: RoundItemRecord[]): Promise<void>;
}

export interface DailyContent {
  fingerprint: string;
  prompts: Prompt[];
}

export interface DailyDeps {
  store: DailyStore;
  content: DailyContent;
  epoch: string;
  now: () => number;
  /** Second opinion on guesses the matcher calls "none"; omit to disable. */
  judge?: (userId: string, prompt: Prompt, text: string, day: string) => Promise<JudgeOutcome>;
}

export class DailyError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

// ───────────────────────────────────────────── content caches (per content version)

interface Prepared {
  fingerprint: string;
  byId: Map<string, Prompt>;
  scheduler: Scheduler;
  compiled: Map<string, CompiledPrompt>;
}
const prepared = new Map<string, Prepared>();

function prepare(content: DailyContent, epoch: string): Prepared {
  const k = `${content.fingerprint}|${epoch}`;
  let p = prepared.get(k);
  if (!p) {
    const index: PromptMeta[] = content.prompts.map(({ answers, ...m }) => ({ ...m, answerCount: answers.length }));
    p = {
      fingerprint: indexFingerprint(index),
      byId: new Map(content.prompts.map((x) => [x.id, x])),
      scheduler: createScheduler(index, { epoch }),
      compiled: new Map(),
    };
    prepared.set(k, p);
  }
  return p;
}

function promptOf(p: Prepared, id: string): Prompt {
  const x = p.byId.get(id);
  if (!x) throw new DailyError(500, "content", `Prompt ${id} is missing from the server's content`);
  return x;
}

function compiledOf(p: Prepared, prompt: Prompt): CompiledPrompt {
  let c = p.compiled.get(prompt.id);
  if (!c) {
    c = compilePrompt(prompt);
    p.compiled.set(prompt.id, c);
  }
  return c;
}

// ───────────────────────────────────────────── views

const toRoundPrompt = (p: Prompt): RoundPrompt => ({
  id: p.id,
  text: p.text,
  topic: p.topic,
  fe: p.fe,
  difficulty: p.difficulty,
});

export const toReveal = (p: Prompt): RevealPrompt => ({
  id: p.id,
  text: p.text,
  topic: p.topic,
  answers: p.answers.map((a) => ({ name: a.name, tier: a.tier, ...(a.note ? { note: a.note } : {}) })),
});

const publicItem = (i: DailyItem): PublicItem => ({
  settled: i.settledAt !== null,
  typed: i.typed,
  name: i.name,
  tier: i.tier,
  ...(i.judged ? { judged: true } : {}),
});

export function summarize(s: DailySession): DailyResultSummary {
  return {
    points: s.items.reduce((n, i) => n + pointsFor(i.tier), 0),
    tiers: s.items.map((i) => (i.tier == null ? -1 : i.tier)),
  };
}

const emptyItem = (): DailyItem => ({
  openedAt: null,
  settledAt: null,
  answerIdx: null,
  name: null,
  tier: null,
  typed: null,
  judged: false,
  guesses: 0,
});

/** Settle every opened prompt whose window has closed. Returns true if anything changed. */
function sweepExpired(s: DailySession, now: number): boolean {
  let changed = false;
  for (const it of s.items)
    if (it.settledAt === null && it.openedAt !== null && now > it.openedAt + WINDOW_MS) {
      it.settledAt = it.openedAt + WINDOW_MS;
      changed = true;
    }
  return changed;
}

// ───────────────────────────────────────────── request validation

export function parseDailyRequest(body: unknown): DailyRequest {
  const b = body as Record<string, unknown> | null;
  const bad = (m: string) => new DailyError(400, "bad_request", m);
  if (!b || typeof b !== "object") throw bad("Expected a JSON object");
  const action = b.action;
  if (action === "start") return { action };
  const dk = b.dateKey;
  if (typeof dk !== "string" || !isDateKey(dk)) throw bad("dateKey must be YYYY-MM-DD");
  if (action === "finish" || action === "reveal") return { action, dateKey: dk };
  const index = b.index;
  if (typeof index !== "number" || !Number.isInteger(index) || index < 0 || index > 20) throw bad("Bad index");
  if (action === "open" || action === "miss") return { action, dateKey: dk, index };
  if (action === "guess") {
    if (typeof b.text !== "string") throw bad("text must be a string");
    return { action, dateKey: dk, index, text: b.text.slice(0, MAX_GUESS_CHARS) };
  }
  throw bad("Unknown action");
}

// ───────────────────────────────────────────── handler

export async function handleDaily(deps: DailyDeps, userId: string, req: DailyRequest): Promise<unknown> {
  const prep = prepare(deps.content, deps.epoch);
  switch (req.action) {
    case "start":
      return start(deps, prep, userId);
    case "open":
      return open(deps, prep, userId, req.dateKey, req.index);
    case "guess":
      return guess(deps, prep, userId, req.dateKey, req.index, req.text);
    case "miss":
      return miss(deps, userId, req.dateKey, req.index);
    case "finish":
      return finish(deps, prep, userId, req.dateKey);
    case "reveal":
      return reveal(deps, prep, userId, req.dateKey);
  }
}

/** Load the session, let `fn` change it, and save with an optimistic-concurrency check (retries on races). */
async function mutate<T>(
  deps: DailyDeps,
  userId: string,
  dateKey: string,
  fn: (s: DailySession, now: number) => { changed: boolean; value: T },
): Promise<{ s: DailySession; value: T }> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const s = await deps.store.get(userId, dateKey);
    if (!s) throw new DailyError(404, "no_session", "No daily in progress for that day");
    const now = deps.now();
    const swept = sweepExpired(s, now);
    const { changed, value } = fn(s, now);
    if (!changed && !swept) return { s, value };
    const rev = s.rev;
    if (await deps.store.update(s, rev)) {
      s.rev = rev + 1;
      return { s, value };
    }
  }
  throw new DailyError(409, "conflict", "Too many simultaneous requests; try again");
}

const resumeAt = (s: DailySession) => {
  const i = s.items.findIndex((x) => x.settledAt === null);
  return i < 0 ? s.items.length : i;
};

async function start(deps: DailyDeps, prep: Prepared, userId: string): Promise<DailyStartResponse> {
  const now = deps.now();
  const today = etDateKey(now);
  const metas = prep.scheduler.day(today);
  if (!metas.length) return { status: "unavailable", reason: "before-epoch" };
  let s = await deps.store.get(userId, today);
  if (!s) {
    s = await deps.store.create({
      userId,
      dateKey: today,
      dailyNo: dailyNumber(today, deps.epoch),
      contentFp: prep.fingerprint,
      promptIds: metas.map((m) => m.id),
      items: metas.map(emptyItem),
      startedAt: now,
      finishedAt: null,
      rev: 0,
    });
  } else if (!s.finishedAt && sweepExpired(s, now)) {
    ({ s } = await mutate(deps, userId, today, () => ({ changed: false, value: null })));
  }
  const prompts = s.promptIds.map((id) => toRoundPrompt(promptOf(prep, id)));
  const items = s.items.map(publicItem);
  if (s.finishedAt) {
    return {
      status: "finished",
      dateKey: s.dateKey,
      dailyNo: s.dailyNo,
      prompts,
      items,
      result: summarize(s),
      reveal: s.promptIds.map((id) => toReveal(promptOf(prep, id))),
    };
  }
  return { status: "playing", dateKey: s.dateKey, dailyNo: s.dailyNo, prompts, items, resumeAt: resumeAt(s) };
}

function checkPlayable(s: DailySession, index: number) {
  if (s.finishedAt) throw new DailyError(409, "finished", "This daily is already finished");
  if (index >= s.items.length) throw new DailyError(400, "bad_request", "Bad index");
}

/** Opening prompt i forfeits any earlier prompt still open (the player moved on). */
function openItem(s: DailySession, index: number, now: number): boolean {
  let changed = false;
  for (let j = 0; j < index; j++) {
    const it = s.items[j]!;
    if (it.settledAt === null) {
      it.openedAt ??= now;
      it.settledAt = now;
      changed = true;
    }
  }
  const it = s.items[index]!;
  if (it.openedAt === null) {
    it.openedAt = now;
    changed = true;
  }
  return changed;
}

async function open(
  deps: DailyDeps,
  _prep: Prepared,
  userId: string,
  dateKey: string,
  index: number,
): Promise<DailyOpenResponse> {
  const { s } = await mutate(deps, userId, dateKey, (s, now) => {
    checkPlayable(s, index);
    return { changed: openItem(s, index, now), value: null };
  });
  const it = s.items[index]!;
  if (it.settledAt !== null) return { remainingMs: 0 };
  return { remainingMs: Math.max(0, Math.min(PROMPT_MS, it.openedAt! + PROMPT_MS - deps.now())) };
}

async function guess(
  deps: DailyDeps,
  prep: Prepared,
  userId: string,
  dateKey: string,
  index: number,
  text: string,
): Promise<GuessResult> {
  // Phase 1: count the guess and run the matcher (fast; inside the concurrency-checked update).
  type Step = { r: GuessResult; judgeText: string | null; prompt: Prompt };
  const { value: step } = await mutate<Step>(deps, userId, dateKey, (s, now) => {
    checkPlayable(s, index);
    const prompt = promptOf(prep, s.promptIds[index]!);
    let changed = openItem(s, index, now); // tolerate a lost open() call
    const it = s.items[index]!;
    if (it.settledAt !== null) return { changed, value: { r: { kind: "closed" }, judgeText: null, prompt } };
    if (it.guesses >= MAX_GUESSES_PER_PROMPT)
      return { changed, value: { r: { kind: "none" }, judgeText: null, prompt } };
    it.guesses++;
    changed = true;
    const m = match(compiledOf(prep, prompt), text);
    if (m.kind === "match") {
      Object.assign(it, {
        settledAt: now,
        answerIdx: m.answer.i,
        name: m.answer.name,
        tier: m.answer.tier,
        typed: text.trim().slice(0, MAX_GUESS_CHARS),
      });
      return { changed, value: { r: { kind: "match", name: m.answer.name, tier: m.answer.tier }, judgeText: null, prompt } };
    }
    const r: GuessResult = { kind: m.kind === "duplicate" ? "duplicate" : m.kind };
    return { changed, value: { r, judgeText: m.kind === "none" && deps.judge ? text : null, prompt } };
  });
  if (step.judgeText === null || !deps.judge) return step.r;

  // Phase 2: the judge (slow network call) runs outside the update; its verdict applies only if the
  // prompt is still open and the guess arrived inside the window.
  const receivedAt = deps.now();
  const j = await deps.judge(userId, step.prompt, step.judgeText, dateKey);
  if (j.kind !== "match") return step.r;
  const { value } = await mutate<GuessResult>(deps, userId, dateKey, (s) => {
    const it = s.items[index]!;
    if (s.finishedAt || it.settledAt !== null || it.openedAt === null || receivedAt > it.openedAt + WINDOW_MS)
      return { changed: false, value: { kind: "closed" } };
    Object.assign(it, {
      settledAt: receivedAt,
      answerIdx: j.answerIdx,
      name: j.name,
      tier: j.tier,
      typed: step.judgeText!.trim().slice(0, MAX_GUESS_CHARS),
      judged: true,
    });
    return { changed: true, value: { kind: "match", name: j.name, tier: j.tier, judged: true } };
  });
  return value;
}

async function miss(deps: DailyDeps, userId: string, dateKey: string, index: number): Promise<{ ok: true }> {
  await mutate(deps, userId, dateKey, (s, now) => {
    checkPlayable(s, index);
    let changed = openItem(s, index, now);
    const it = s.items[index]!;
    if (it.settledAt === null) {
      it.settledAt = now;
      changed = true;
    }
    return { changed, value: null };
  });
  return { ok: true };
}

function roundItems(prep: Prepared, s: DailySession): RoundItemRecord[] {
  return s.items.map((it, i) => {
    const p = promptOf(prep, s.promptIds[i]!);
    return {
      promptId: p.id,
      topic: p.topic,
      fe: p.fe,
      typed: it.typed,
      answerName: it.name,
      tier: it.tier,
      points: pointsFor(it.tier),
      ...(it.judged ? { judged: true } : {}),
    };
  });
}

async function finish(deps: DailyDeps, prep: Prepared, userId: string, dateKey: string): Promise<DailyFinishResponse> {
  const { s } = await mutate(deps, userId, dateKey, (s, now) => {
    if (s.finishedAt) return { changed: false, value: null };
    for (const it of s.items)
      if (it.settledAt === null) {
        it.openedAt ??= now;
        it.settledAt = now;
      }
    s.finishedAt = now;
    return { changed: true, value: null };
  });
  const result = summarize(s);
  await deps.store.saveResult(s, result, roundItems(prep, s));
  return {
    dateKey: s.dateKey,
    dailyNo: s.dailyNo,
    items: s.items.map(publicItem),
    result,
    reveal: s.promptIds.map((id) => toReveal(promptOf(prep, id))),
  };
}

/** Answers for a finished daily, or for any past day (spoilers are fine once the day is over). */
async function reveal(
  deps: DailyDeps,
  prep: Prepared,
  userId: string,
  dateKey: string,
): Promise<{ reveal: RevealPrompt[]; items: PublicItem[] | null; result: DailyResultSummary | null }> {
  const today = etDateKey(deps.now());
  const s = await deps.store.get(userId, dateKey);
  if (s?.finishedAt || (dateKey < today && dateKey >= deps.epoch)) {
    const ids = s?.promptIds ?? prep.scheduler.day(dateKey).map((m) => m.id);
    return {
      reveal: ids.map((id) => toReveal(promptOf(prep, id))),
      items: s?.finishedAt ? s.items.map(publicItem) : null,
      result: s?.finishedAt ? summarize(s) : null,
    };
  }
  throw new DailyError(403, "not_finished", "Answers unlock when you finish the daily");
}
