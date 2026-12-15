import type { FeArea, PromptMeta, TopicId } from "./types.ts";
import { type Rng, pickWeighted } from "./rng.ts";

export interface FeAreaInfo {
  id: FeArea;
  /** Number as listed in the NCEES spec. */
  n: number;
  name: string;
  min: number;
  max: number;
}

/**
 * NCEES FE Civil CBT exam specification, effective beginning with the July 2020 examinations
 * (110 questions). Verified against ncees.org (FE-Civil-CBT-specs-1.pdf, linked from the FE exam page) in Dec 2026.
 */
export const FE_AREAS: readonly FeAreaInfo[] = [
  { id: "math-stats", n: 1, name: "Mathematics and Statistics", min: 8, max: 12 },
  { id: "ethics", n: 2, name: "Ethics and Professional Practice", min: 4, max: 6 },
  { id: "economics", n: 3, name: "Engineering Economics", min: 5, max: 8 },
  { id: "statics", n: 4, name: "Statics", min: 8, max: 12 },
  { id: "dynamics", n: 5, name: "Dynamics", min: 4, max: 6 },
  { id: "mechanics-of-materials", n: 6, name: "Mechanics of Materials", min: 7, max: 11 },
  { id: "materials", n: 7, name: "Materials", min: 5, max: 8 },
  { id: "fluid-mechanics", n: 8, name: "Fluid Mechanics", min: 6, max: 9 },
  { id: "surveying", n: 9, name: "Surveying", min: 6, max: 9 },
  {
    id: "water-resources-environmental",
    n: 10,
    name: "Water Resources and Environmental Engineering",
    min: 10,
    max: 15,
  },
  { id: "structural", n: 11, name: "Structural Engineering", min: 10, max: 15 },
  { id: "geotechnical", n: 12, name: "Geotechnical Engineering", min: 10, max: 15 },
  { id: "transportation", n: 13, name: "Transportation Engineering", min: 9, max: 14 },
  { id: "construction", n: 14, name: "Construction Engineering", min: 8, max: 12 },
];
export const FE_AREA_IDS: readonly FeArea[] = FE_AREAS.map((a) => a.id);
export const FE_SPEC_LABEL = "NCEES FE Civil CBT specification (effective July 2020)";

const AREA_BY_ID = new Map(FE_AREAS.map((a) => [a.id, a]));
export function feAreaInfo(id: FeArea): FeAreaInfo {
  return AREA_BY_ID.get(id)!;
}
export function isFeArea(x: string): x is FeArea {
  return AREA_BY_ID.has(x as FeArea);
}
/** Weight = midpoint of the spec's question range. */
export const feWeight = (id: FeArea): number => {
  const a = feAreaInfo(id);
  return (a.min + a.max) / 2;
};

/** The FE areas a topic usually feeds. Content may tag any prompt with any areas; this is the default/suggestion. */
export const TOPIC_FE_DEFAULT: Record<TopicId, FeArea[]> = {
  "statics-dynamics": ["statics", "dynamics"],
  "mechanics-of-materials": ["mechanics-of-materials"],
  materials: ["materials"],
  "structural-analysis": ["structural"],
  "structural-design": ["structural"],
  geotechnical: ["geotechnical"],
  "fluids-hydraulics": ["fluid-mechanics", "water-resources-environmental"],
  "hydrology-water-resources": ["water-resources-environmental"],
  environmental: ["water-resources-environmental"],
  transportation: ["transportation"],
  surveying: ["surveying"],
  "construction-management": ["construction"],
  "engineering-economics": ["economics"],
  "ethics-practice": ["ethics"],
  "codes-standards": [],
  "math-statistics": ["math-stats"],
  "history-famous-structures": [],
  "industry-jobsite": ["construction"],
};

/**
 * Pick prompts for an FE round: draw a knowledge area weighted by its spec midpoint (without replacement while
 * areas remain), then a random FE-tagged prompt in that area. Only intro/FE difficulty prompts are used.
 */
export function pickFeRound(
  index: readonly PromptMeta[],
  count: number,
  rng: Rng,
  avoid: ReadonlySet<string> = new Set(),
): PromptMeta[] {
  const eligible = index.filter((p) => p.fe.length > 0 && p.difficulty !== "practitioner" && !p.retiredOn);
  const byArea = new Map<FeArea, PromptMeta[]>();
  for (const p of eligible) for (const a of p.fe) (byArea.get(a) ?? byArea.set(a, []).get(a)!).push(p);
  const out: PromptMeta[] = [];
  const chosen = new Set<string>();
  let areas = FE_AREA_IDS.filter((a) => byArea.has(a));
  let guard = 0;
  while (out.length < count && areas.length && guard++ < 200) {
    const area = pickWeighted(areas, feWeight, rng)!;
    areas = areas.filter((a) => a !== area);
    const pool = (byArea.get(area) ?? []).filter((p) => !chosen.has(p.id));
    const fresh = pool.filter((p) => !avoid.has(p.id));
    const from = fresh.length ? fresh : pool;
    if (from.length) {
      const p = from[Math.floor(rng() * from.length)]!;
      out.push(p);
      chosen.add(p.id);
    }
    if (!areas.length) areas = FE_AREA_IDS.filter((a) => byArea.has(a));
  }
  return out;
}

export interface FeAreaResult {
  area: FeArea;
  prompts: number;
  points: number;
  misses: number;
}
export type FeVerdict = "strong" | "ok" | "weak";

/** Average points per prompt below 30 (an Engineer-in-Training answer) or any miss marks an area weak. */
export function feVerdict(r: Pick<FeAreaResult, "prompts" | "points" | "misses">): FeVerdict {
  if (!r.prompts) return "ok";
  const avg = r.points / r.prompts;
  if (r.misses / r.prompts >= 0.5 || avg < 20) return "weak";
  if (avg >= 45 && r.misses === 0) return "strong";
  return "ok";
}

/** Aggregate per-area results. A prompt tagged with several areas counts toward each. */
export function feAreaReport(
  rows: readonly { fe: readonly FeArea[]; points: number; missed: boolean }[],
): FeAreaResult[] {
  const acc = new Map<FeArea, FeAreaResult>();
  for (const r of rows)
    for (const area of r.fe) {
      const x = acc.get(area) ?? { area, prompts: 0, points: 0, misses: 0 };
      x.prompts++;
      x.points += r.points;
      if (r.missed) x.misses++;
      acc.set(area, x);
    }
  return FE_AREA_IDS.filter((a) => acc.has(a)).map((a) => acc.get(a)!);
}
