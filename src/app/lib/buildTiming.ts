/**
 * How long the tower takes to go up after an answer, shared by the scene, the reveal's auto-advance and the
 * build sounds. Rarer answers add more floors and get a slower, fuller build: about 1.5 s for a common
 * answer, 3 s for a deep cut.
 */
import { feetFor, pointsFor } from "../../engine/scoring.ts";
import type { Tier } from "../../engine/types.ts";

export const FLOOR_FT = 13;
/** Time on the reveal after the last floor lands, before the next prompt opens on its own. */
export const HOLD_MS = 1500;
/** The reveal for a miss (nothing to build). */
export const MISS_REVEAL_MS = 1800;

export function buildMs(floors: number): number {
  return Math.round(Math.min(3000, 1300 + Math.max(0, floors) * 55));
}

export const floorsFor = (tier: Tier | null): number => (tier == null ? 0 : feetFor(pointsFor(tier)) / FLOOR_FT);

/** How long a revealed prompt stays up before the round moves on by itself. */
export function revealMs(tier: Tier | null, reduced: boolean): number {
  if (tier == null || reduced) return MISS_REVEAL_MS;
  return buildMs(floorsFor(tier)) + HOLD_MS;
}
