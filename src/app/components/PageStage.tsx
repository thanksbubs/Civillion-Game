import { useRef, type ReactNode } from "react";
import { feetFor } from "../../engine/scoring.ts";
import { MILESTONES } from "../lib/content.ts";
import { useStats } from "../state/stats.ts";
import { Scene, useSceneLayout, useSize } from "./Scene.tsx";

/**
 * The page banner for the quieter pages (Stats, Settings, Account, Leaderboards): a short strip of the
 * dusk city with the player's tallest tower, the page title over it, fading into the page. The body
 * follows in the usual column.
 */
export function PageStage({
  title,
  lede,
  narrow = false,
  children,
}: {
  title: ReactNode;
  lede?: ReactNode;
  /** keep the title and body to the reading measure (forms) */
  narrow?: boolean;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const size = useSize(box);
  const best = useStats((s) => s.rounds.reduce((m, r) => Math.max(m, r.points), 0));
  const layout = useSceneLayout(size, feetFor(best), MILESTONES, "done", 16, size.w >= 900 ? 0.8 : 0.82);
  return (
    <>
      <div className="page-stage">
        <div className="page-stage-scene" ref={box} aria-hidden="true">
          <Scene layout={layout} milestones={MILESTONES} mode="done" datums={false} />
        </div>
        <div className={narrow ? "wrap page-stage-text page-narrow" : "wrap page-stage-text"}>
          <h1>{title}</h1>
          {lede && <p className="page-lede">{lede}</p>}
        </div>
      </div>
      <div className={narrow ? "wrap page-narrow" : "wrap"}>{children}</div>
    </>
  );
}
