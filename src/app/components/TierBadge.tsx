import type { Tier } from "../../engine/types.ts";
import { TIERS } from "../../engine/scoring.ts";

export function TierBadge({ tier, showPoints = true }: { tier: Tier | null; showPoints?: boolean }) {
  if (tier == null) return <span className="tier tier-miss">Missed</span>;
  const t = TIERS[tier]!;
  return (
    <span className={`tier tier-${tier}`}>
      {t.name}
      {showPoints && <span aria-hidden="true">· {t.points}</span>}
      {showPoints && <span className="sr-only">, {t.points} points</span>}
    </span>
  );
}
