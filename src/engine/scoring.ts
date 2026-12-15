import type { Tier } from "./types.ts";

export interface TierInfo {
  tier: Tier;
  name: string;
  points: number;
  square: string;
  blurb: string;
}

/** Rarity tiers. Ranked by how obscure an answer is for the audience, not by importance. */
export const TIERS: readonly TierInfo[] = [
  { tier: 0, name: "Engineering Student", points: 10, square: "⬜", blurb: "The answer almost everyone gives" },
  { tier: 1, name: "Overdesigned", points: 15, square: "🟨", blurb: "Solid, and plenty of people think of it" },
  { tier: 2, name: "Engineer in Training", points: 30, square: "🟩", blurb: "Less common: you've done the reading" },
  { tier: 3, name: "Mid-Level Engineer", points: 60, square: "🟦", blurb: "Unusual: real experience showing" },
  { tier: 4, name: "Professional Engineer", points: 85, square: "🟪", blurb: "A deep cut most engineers won't name" },
  { tier: 5, name: "Principal Engineer", points: 100, square: "🟧", blurb: "Almost nobody says this" },
];
export const MISS_SQUARE = "⬛";

export const PROMPTS_PER_ROUND = 7;
export const SECONDS_PER_PROMPT = 25;
export const URGENT_SECONDS = 5;
export const FT_PER_POINT = 4;
export const MAX_POINTS = TIERS[5]!.points * PROMPTS_PER_ROUND;
/** Server-side grace on top of the visible timer, for network latency. */
export const GRACE_SECONDS = 2;

export const pointsFor = (tier: Tier | null | undefined): number => (tier == null ? 0 : (TIERS[tier]?.points ?? 0));
export const feetFor = (points: number): number => points * FT_PER_POINT;
export const tierInfo = (tier: Tier): TierInfo => TIERS[tier]!;

export interface Milestone {
  name: string;
  short: string;
  ft: number;
  city: string;
  /** Use "the" before the name in sentences ("Taller than the Eiffel Tower"). */
  article: boolean;
  source: string;
}

export function milestonePassed(ms: readonly Milestone[], ft: number): Milestone | null {
  let best: Milestone | null = null;
  for (const m of ms) if (m.ft <= ft && (!best || m.ft >= best.ft)) best = m;
  return best;
}

export function milestoneNext(ms: readonly Milestone[], ft: number): Milestone | null {
  let best: Milestone | null = null;
  for (const m of ms) if (m.ft > ft && (!best || m.ft < best.ft)) best = m;
  return best;
}

export const fmtInt = (n: number): string => Math.round(n).toLocaleString("en-US");
const the = (m: Milestone) => (m.article ? "the " : "") + m.name;

/** One-line verdict for a height, e.g. "Taller than the Eiffel Tower (1,083 ft)". */
export function heightVerdict(ms: readonly Milestone[], ft: number): string {
  const p = milestonePassed(ms, ft);
  const n = milestoneNext(ms, ft);
  if (!p) return n ? `${fmtInt(n.ft - ft)} ft short of ${the(n)}` : "";
  if (!n) return `Taller than ${the(p)}: the tallest building on Earth`;
  return `Taller than ${the(p)} (${fmtInt(p.ft)} ft)`;
}
