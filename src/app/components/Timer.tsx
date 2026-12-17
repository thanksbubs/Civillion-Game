import { useEffect, useRef } from "react";
import { URGENT_SECONDS } from "../../engine/scoring.ts";
import { playTick } from "../lib/sound.ts";

/** Countdown bar + seconds. Turns urgent in the last 5 s and announces 10 s / 5 s to screen readers. */
export function Timer({
  deadline,
  total,
  now,
  running,
}: {
  deadline: number;
  total: number;
  now: number;
  running: boolean;
}) {
  const left = Math.max(0, deadline - now);
  const secs = Math.min(total, Math.ceil(left / 1000));
  const urgent = running && secs <= URGENT_SECONDS;
  const lastTick = useRef(-1);
  useEffect(() => {
    if (running && urgent && secs !== lastTick.current && secs > 0) {
      lastTick.current = secs;
      playTick();
    }
  }, [secs, urgent, running]);
  const pct = Math.max(0, Math.min(100, (left / (total * 1000)) * 100));
  return (
    <div className={`timer ${urgent ? "urgent" : ""}`.trim()} data-urgent={urgent || undefined}>
      <div
        className="timer-track"
        role="progressbar"
        aria-label="Time left"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={secs}
        aria-valuetext={`${secs} seconds left`}
      >
        <span className="timer-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="timer-secs" aria-hidden="true" data-testid="timer-secs">
        {secs}
      </span>
      <span className="sr-only" aria-live="polite">
        {running && (secs === 10 || secs === 5) ? `${secs} seconds left` : ""}
      </span>
    </div>
  );
}
