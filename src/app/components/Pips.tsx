import type { Tier } from "../../engine/types.ts";
import { TIERS } from "../../engine/scoring.ts";

/** One square per prompt: tier colour when answered, dark when missed, outline when upcoming. */
export function Pips({
  results,
  current,
  total,
}: {
  results: (Tier | null | undefined)[];
  current: number;
  total: number;
}) {
  return (
    <ol className="pips" aria-label="Round progress">
      {Array.from({ length: total }, (_, i) => {
        const r = results[i];
        const state = r === undefined ? (i === current ? "current" : "todo") : r === null ? "miss" : `t${r}`;
        const label =
          r === undefined ? (i === current ? "current prompt" : "not played") : r === null ? "missed" : TIERS[r]!.name;
        return (
          <li key={i} className={`pip pip-${state}`} data-testid="pip" data-state={state}>
            <span className="sr-only">
              Prompt {i + 1}: {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
