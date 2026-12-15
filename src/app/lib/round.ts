/**
 * A round's backend. The Play screen talks only to this interface, so the same UI runs:
 * - locally (practice, FE, party, offline/unranked daily): matching against loaded topic bundles
 * - server-scored (ranked daily, Phase 4): answers never reach the client before finish()
 */
import type { Prompt, PromptMeta, Tier } from "../../engine/types.ts";
import { match } from "../../engine/match.ts";
import { compiled } from "./content.ts";

export type { GuessResult, RevealAnswer, RevealPrompt, RoundPrompt } from "../../engine/protocol.ts";
import type { GuessResult, RevealPrompt, RoundPrompt } from "../../engine/protocol.ts";

/** A prompt already settled before this page loaded (resuming a server daily). */
export interface SettledItem {
  typed: string | null;
  name: string | null;
  tier: Tier | null;
  judged?: boolean;
}

export interface RoundStart {
  prompts: RoundPrompt[];
  /** Resume point: earlier prompts are already settled (index = prompts.length → only finish() is left). */
  resume?: { index: number; settled: SettledItem[] };
}

export interface RoundBackend {
  ranked: boolean;
  /** Set by start() for the daily: the server's day and number (authoritative). */
  info?: { dateKey: string; dailyNo: number };
  start(): Promise<RoundStart>;
  /** The prompt at `index` is now on screen (the server stamps its clock). Returns ms left, if known. */
  open(index: number): Promise<number | void>;
  guess(index: number, text: string): Promise<GuessResult>;
  /** Time ran out or the player skipped. */
  miss(index: number): Promise<void>;
  /** Ends the round; returns every answer for the review screen. */
  finish(): Promise<RevealPrompt[]>;
}

export const toRoundPrompt = (p: Prompt): RoundPrompt => ({ id: p.id, text: p.text, topic: p.topic, fe: p.fe, difficulty: p.difficulty });

export const toReveal = (p: Prompt): RevealPrompt => ({
  id: p.id,
  text: p.text,
  topic: p.topic,
  answers: p.answers.map((a) => ({ name: a.name, tier: a.tier, ...(a.note ? { note: a.note } : {}) })),
});

/** Second opinion for "not on our list" (the judge Edge Function); null = no opinion. */
export type LocalJudge = (promptId: string, text: string) => Promise<GuessResult | null>;

/** Local matching against prompts already loaded from topic bundles. */
export function localBackend(prompts: Prompt[], judge?: LocalJudge): RoundBackend {
  return {
    ranked: false,
    start: async () => ({ prompts: prompts.map(toRoundPrompt) }),
    open: async () => {},
    guess: async (index, text) => {
      const p = prompts[index];
      if (!p) return { kind: "closed" };
      const r = match(compiled(p), text);
      if (r.kind === "match") return { kind: "match", name: r.answer.name, tier: r.answer.tier };
      if (r.kind === "none" && judge) {
        const j = await judge(p.id, text).catch(() => null);
        if (j?.kind === "match") return j;
      }
      return { kind: r.kind };
    },
    miss: async () => {},
    finish: async () => prompts.map(toReveal),
  };
}

/**
 * Like localBackend, but the round starts at once from the built-in prompt index (texts only) while the
 * answer bundles download in the background; guesses wait for them. Keeps the prompt on screen fast.
 */
export function lazyLocalBackend(metas: PromptMeta[], load: () => Promise<Prompt[]>, judge?: LocalJudge): RoundBackend {
  let inner: Promise<RoundBackend> | null = null;
  const ready = () => (inner ??= load().then((ps) => localBackend(ps, judge)));
  return {
    ranked: false,
    start: async () => {
      void ready().catch(() => (inner = null)); // retried on the first guess
      return { prompts: metas.map((m) => ({ id: m.id, text: m.text, topic: m.topic, fe: m.fe, difficulty: m.difficulty })) };
    },
    open: async () => {},
    guess: async (i, text) => (await ready()).guess(i, text),
    miss: async () => {},
    finish: async () => (await ready()).finish(),
  };
}
