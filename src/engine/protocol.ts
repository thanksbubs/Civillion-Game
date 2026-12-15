/**
 * Wire types shared by the client and the Edge Functions (`daily`, `judge`).
 * Nothing here carries an answer list except RevealPrompt, which the server sends only after a round ends.
 */
import type { Difficulty, FeArea, Tier, TopicId } from "./types.ts";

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

/** One prompt's state as the player may see it during a daily. */
export interface PublicItem {
  settled: boolean;
  typed: string | null;
  name: string | null;
  tier: Tier | null;
  judged?: boolean;
}

export interface DailyResultSummary {
  points: number;
  /** Per prompt: tier, or -1 for a miss. */
  tiers: number[];
}

export type DailyRequest =
  | { action: "start" }
  | { action: "open"; dateKey: string; index: number }
  | { action: "guess"; dateKey: string; index: number; text: string }
  | { action: "miss"; dateKey: string; index: number }
  | { action: "finish"; dateKey: string }
  | { action: "reveal"; dateKey: string };

export type DailyStartResponse =
  | {
      status: "playing";
      dateKey: string;
      dailyNo: number;
      prompts: RoundPrompt[];
      items: PublicItem[];
      /** First prompt not yet settled (= prompts.length when only finish() is left). */
      resumeAt: number;
    }
  | {
      status: "finished";
      dateKey: string;
      dailyNo: number;
      prompts: RoundPrompt[];
      items: PublicItem[];
      result: DailyResultSummary;
      reveal: RevealPrompt[];
    }
  | { status: "unavailable"; reason: "before-epoch" };

export interface DailyOpenResponse {
  /** Milliseconds left on this prompt's server clock (grace excluded). */
  remainingMs: number;
}

export interface DailyFinishResponse {
  dateKey: string;
  dailyNo: number;
  items: PublicItem[];
  result: DailyResultSummary;
  reveal: RevealPrompt[];
}

export interface JudgeRequest {
  promptId: string;
  text: string;
}
