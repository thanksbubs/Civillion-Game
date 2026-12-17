import type { Tier } from "../../engine/types.ts";
import { TIERS } from "../../engine/scoring.ts";

/** Six small bars, the first tier+1 filled: tells tiers apart without relying on colour. */
export function RankMark({ tier }: { tier: Tier | null }) {
  const on = tier == null ? 0 : tier + 1;
  return (
    <span className="rank" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} className={i < on ? "on" : undefined} />
      ))}
    </span>
  );
}

/** Tier name in its colour, with a rank mark and (optionally) the points. Never colour alone. */
export function TierBadge({
  tier,
  showPoints = true,
  missLabel = "Missed",
  className = "",
}: {
  tier: Tier | null;
  showPoints?: boolean;
  missLabel?: string;
  className?: string;
}) {
  if (tier == null)
    return (
      <span className={`tier tier-miss ${className}`.trim()} data-testid="tier-badge" data-tier="miss">
        <RankMark tier={null} />
        {missLabel}
      </span>
    );
  const t = TIERS[tier]!;
  return (
    <span className={`tier tier-${tier} ${className}`.trim()} data-testid="tier-badge" data-tier={tier}>
      <RankMark tier={tier} />
      {t.name}
      {showPoints && (
        <span className="tier-pts" aria-hidden="true">
          {t.points}
        </span>
      )}
      {showPoints && <span className="sr-only">, {t.points} points</span>}
    </span>
  );
}
