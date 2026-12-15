import type { Tier } from "./types.ts";
import { MISS_SQUARE, TIERS, fmtInt } from "./scoring.ts";

export interface ShareInput {
  /** e.g. "Civillion #42" or "Civillion Practice" */
  title: string;
  tiers: readonly (Tier | null)[];
  ft: number;
  verdict?: string;
  url?: string;
}

/** Spoiler-free share text: tier squares, height and a link. Never includes answers or prompts. */
export function shareText({ title, tiers, ft, verdict, url }: ShareInput): string {
  const squares = tiers.map((t) => (t == null ? MISS_SQUARE : TIERS[t]!.square)).join("");
  const lines = [`${title} 🏗️ ${fmtInt(ft)} ft`, squares];
  if (verdict) lines.push(verdict);
  if (url) lines.push(url);
  return lines.join("\n");
}
