/**
 * A round's backend. The Play screen talks only to this interface, so the same UI runs:
 * - locally (practice, FE, party, offline/unranked daily): matching against loaded topic bundles
 * - server-scored (ranked daily, Phase 4): answers never reach the client before finish()
 */
import type { Difficulty, FeArea, Prompt, Tier, TopicId } from "../../engine/types.ts";
import { match } from "../../engine/match.ts";
import { compiled } from "./content.ts";

export interface RoundPrompt {
  id: string;
  text: string;
  topic: TopicId;
  fe: FeArea[];
  difficulty: Difficulty;
}

export type GuessResult =
  | { kind: "match"; name: string; tier: Tier; judged?: boolean }
  | { kind: "none" | "vague" | "duplicate" | "empty" | "closed" };

export interface RevealAnswer {
  name: string;
  tier: Tier;
  note?: string;
}
export interface RevealPrompt {
  id: string;
  text: string;
  topic: TopicId;
  answers: RevealAnswer[];
}

export interface RoundBackend {
  ranked: boolean;
  start(): Promise<RoundPrompt[]>;
  /** The prompt at `index` is now on screen (server stamps its clock). */
  open(index: number): Promise<void>;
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

/** Local matching against prompts already loaded from topic bundles. */
export function localBackend(prompts: Prompt[]): RoundBackend {
  return {
    ranked: false,
    start: async () => prompts.map(toRoundPrompt),
    open: async () => {},
    guess: async (index, text) => {
      const p = prompts[index];
      if (!p) return { kind: "closed" };
      const r = match(compiled(p), text);
      if (r.kind === "match") return { kind: "match", name: r.answer.name, tier: r.answer.tier };
      return { kind: r.kind };
    },
    miss: async () => {},
    finish: async () => prompts.map(toReveal),
  };
}
