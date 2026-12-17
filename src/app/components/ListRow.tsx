import type { ReactNode } from "react";
import type { Tier } from "../../engine/types.ts";

/**
 * One answer in a list: a tier stripe, the name with an optional note, and a right-aligned meta column.
 * `mine` highlights the player's own answer (and says so to screen readers).
 */
export function ListRow({
  tier,
  name,
  note,
  meta,
  mine = false,
  testId,
}: {
  tier?: Tier | null;
  name: ReactNode;
  note?: ReactNode;
  meta?: ReactNode;
  mine?: boolean;
  testId?: string;
}) {
  return (
    <li className={`lrow ${mine ? "mine" : ""}`.trim()} data-testid={testId} data-mine={mine || undefined}>
      <span className={`lrow-bar ${tier == null ? "lrow-bar-none" : `lrow-bar-t${tier}`}`} aria-hidden="true" />
      <span className="lrow-main">
        <span className="lrow-name">
          {name}
          {mine && <span className="lrow-mine"> · yours</span>}
        </span>
        {note && <span className="lrow-note">{note}</span>}
      </span>
      {meta != null && <span className="lrow-meta">{meta}</span>}
    </li>
  );
}
