import { useEffect, useId, useMemo, useRef, useState } from "react";
import { type Milestone, fmtInt, milestoneNext, milestonePassed } from "../../engine/scoring.ts";
import { useTween } from "../hooks/useTween.ts";

interface TowerProps {
  ft: number;
  milestones: readonly Milestone[];
  /** Pixel height of the drawing. */
  height: number;
  /** Round finished: swap the crane for a spire. */
  toppedOut?: boolean;
  compact?: boolean;
  className?: string;
}

const FLOOR_FT = 13;
const PODIUM_FLOORS = 3;
const LABEL_GAP = 16;

export function Tower({ ft, milestones, height, toppedOut = false, compact = false, className }: TowerProps) {
  const uid = useId().replace(/:/g, "");
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(360);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => e && setW(Math.max(200, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const shown = useTween(ft, 1100);
  const next = milestoneNext(milestones, ft);
  const passed = milestonePassed(milestones, ft);
  const viewTarget = Math.max(ft * 1.18, (next?.ft ?? ft) * 1.06, compact ? 160 : 240);
  const view = useTween(viewTarget, 1100);

  const h = height;
  const groundY = h - (compact ? 18 : 26);
  const topPad = compact ? 14 : 24;
  const ppf = (groundY - topPad) / Math.max(1, view);
  const bw = Math.round(Math.min(Math.max(w * (compact ? 0.2 : 0.26), 56), compact ? 96 : 150));
  const bx = Math.round(Math.max(w * 0.08, 30));
  const bh = Math.max(0, shown * ppf);
  const top = groundY - bh;
  const floorPx = FLOOR_FT * ppf;
  const podiumH = Math.min(bh, PODIUM_FLOORS * floorPx);
  const crownH = Math.min(Math.max(bh - podiumH, 0), Math.max(floorPx * 2, 6));
  const setback = Math.round(bw * 0.12);
  const labelX = bx + bw + 22;
  const labelW = w - labelX - 6;
  const shortLabels = labelW < 170;

  // Balconies with planters every 5th floor (only where they read as balconies).
  const balconies = useMemo(() => {
    const out: { y: number; side: 0 | 1; plant: boolean }[] = [];
    if (floorPx < 2.6) return out;
    const floors = Math.floor((bh - podiumH - crownH) / floorPx);
    for (let f = 4; f < floors; f += 5) {
      const y = groundY - podiumH - f * floorPx;
      out.push({ y, side: ((f / 5) % 2) as 0 | 1, plant: f % 10 === 4 });
      if (out.length > 70) break;
    }
    return out;
  }, [floorPx, bh, podiumH, crownH, groundY]);

  // Milestone labels: keep the next target and the last passed, then the nearest others, never closer than LABEL_GAP.
  const labels = useMemo(() => {
    const vis = milestones.filter((m) => m.ft <= view * 0.985);
    const pri = (m: Milestone) => (m === next ? -2 : m === passed ? -1 : Math.abs(m.ft - ft));
    const kept: { m: Milestone; y: number }[] = [];
    for (const m of [...vis].sort((a, b) => pri(a) - pri(b))) {
      const y = groundY - m.ft * ppf;
      if (y < topPad + 6 || y > groundY - 8) continue;
      if (kept.some((k) => Math.abs(k.y - y) < LABEL_GAP)) continue;
      kept.push({ m, y });
    }
    return kept;
  }, [milestones, view, next, passed, ft, groundY, ppf, topPad]);

  const desc = passed
    ? `Your tower is ${fmtInt(ft)} feet tall, taller than ${passed.article ? "the " : ""}${passed.name} (${fmtInt(passed.ft)} feet).`
    : `Your tower is ${fmtInt(ft)} feet tall.`;
  const nextDesc = next ? ` Next: ${next.article ? "the " : ""}${next.name} at ${fmtInt(next.ft)} feet.` : "";
  const mullion = Math.max(8, Math.round(bw / 9));
  const crane = !toppedOut && bh > 4;
  const craneH = compact ? 26 : 40;
  const spireH = Math.min(28, 6 + bh * 0.08);
  const labelLift = crane ? craneH + 12 : toppedOut && bh > 4 ? spireH + 8 : 14;

  return (
    <div ref={box} className={`tower ${className ?? ""}`} style={{ height: h }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={desc + nextDesc}>
        <defs>
          <linearGradient id={`sky${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--sky-top)" />
            <stop offset="1" stopColor="var(--sky-bottom)" />
          </linearGradient>
          <pattern
            id={`facade${uid}`}
            patternUnits="userSpaceOnUse"
            width={mullion}
            height={Math.max(floorPx, 1.5)}
            patternTransform={`translate(${bx} ${groundY})`}
          >
            <rect width={mullion} height={Math.max(floorPx, 1.5)} fill="var(--glass)" />
            <rect y={0} width={mullion} height={Math.max(floorPx * 0.28, 0.6)} fill="var(--concrete)" />
            <rect x={0} width={Math.max(1, mullion * 0.12)} height={Math.max(floorPx, 1.5)} fill="var(--steel)" opacity="0.85" />
            <rect x={mullion * 0.55} y={floorPx * 0.32} width={mullion * 0.3} height={Math.max(floorPx * 0.5, 0.5)} fill="var(--glass-2)" opacity="0.55" />
          </pattern>
        </defs>
        <rect width={w} height={groundY} fill={`url(#sky${uid})`} />

        {/* milestone guide lines and labels */}
        <g aria-hidden="true">
          {labels.map(({ m, y }) => {
            const isNext = m === next;
            const done = m.ft <= ft;
            const text = shortLabels ? m.short : `${m.name}`;
            return (
              <g key={m.name} className={`ms ${isNext ? "ms-next" : done ? "ms-done" : ""}`}>
                <line x1={bx - 6} x2={w - 4} y1={y} y2={y} strokeDasharray={isNext ? "6 4" : "2 5"} />
                <text x={labelX} y={y - 4} className="ms-name">
                  {done ? "✓ " : ""}
                  {text}
                </text>
                {!compact && (
                  <text x={w - 6} y={y + 13} className="ms-ft" textAnchor="end">
                    {fmtInt(m.ft)} ft
                  </text>
                )}
              </g>
            );
          })}
        </g>

        {/* the building */}
        <g aria-hidden="true">
          {bh > 0 && (
            <>
              {/* shaft */}
              <rect x={bx} y={top + crownH} width={bw} height={Math.max(0, bh - podiumH - crownH)} fill={`url(#facade${uid})`} />
              <rect x={bx} y={top + crownH} width={bw} height={Math.max(0, bh - podiumH - crownH)} fill="none" stroke="var(--steel)" strokeWidth="2" />
              {/* corner columns */}
              <rect x={bx - 2} y={top + crownH} width={4} height={Math.max(0, bh - crownH)} fill="var(--steel)" />
              <rect x={bx + bw - 2} y={top + crownH} width={4} height={Math.max(0, bh - crownH)} fill="var(--steel)" />
              {/* balconies and planters */}
              {balconies.map((b, i) => {
                const x = b.side ? bx + bw - 1 : bx - 7;
                return (
                  <g key={i}>
                    <rect x={x} y={b.y - 2} width={8} height={2.5} fill="var(--concrete-2)" />
                    {b.plant && <ellipse cx={x + 4} cy={b.y - 3.5} rx={4} ry={2.6} fill="var(--planter)" />}
                  </g>
                );
              })}
              {/* crown setback */}
              {crownH > 0 && (
                <>
                  <rect x={bx + setback} y={top} width={bw - 2 * setback} height={crownH} fill="var(--concrete)" stroke="var(--steel)" strokeWidth="1.5" />
                  <rect x={bx - 4} y={top + crownH - 3} width={bw + 8} height={3} fill="var(--steel)" />
                </>
              )}
              {/* podium */}
              <rect x={bx - 10} y={groundY - podiumH} width={bw + 20} height={podiumH} fill="var(--concrete)" stroke="var(--steel)" strokeWidth="1.5" />
              {podiumH > 8 && <rect x={bx - 4} y={groundY - podiumH * 0.62} width={bw + 8} height={podiumH * 0.45} fill="var(--glass)" opacity="0.9" />}
              {podiumH > 4 && <rect x={bx - 14} y={groundY - podiumH} width={bw + 28} height={3} fill="var(--steel)" />}
            </>
          )}
          {/* crane while building, spire when topped out */}
          {crane && (
            <g className="crane" stroke="var(--accent)" strokeWidth="2" fill="none">
              <line x1={bx + bw * 0.5} y1={top} x2={bx + bw * 0.5} y2={top - craneH} />
              <line x1={bx + bw * 0.5 - bw * 0.45} y1={top - craneH + 3} x2={bx + bw * 0.5 + bw * 0.9} y2={top - craneH + 3} />
              <line x1={bx + bw * 0.5} y1={top - craneH - 7} x2={bx + bw * 0.5 + bw * 0.9} y2={top - craneH + 3} strokeWidth="1" />
              <line x1={bx + bw * 0.5} y1={top - craneH - 7} x2={bx + bw * 0.5 - bw * 0.45} y2={top - craneH + 3} strokeWidth="1" />
              <rect x={bx + bw * 0.5 - bw * 0.45} y={top - craneH + 3} width={7} height={5} fill="var(--steel)" stroke="none" />
              <line x1={bx + bw * 0.5 + bw * 0.7} y1={top - craneH + 3} x2={bx + bw * 0.5 + bw * 0.7} y2={top - craneH * 0.35} strokeWidth="1" />
              <rect x={bx + bw * 0.5 + bw * 0.7 - 3} y={top - craneH * 0.35} width={6} height={4} fill="var(--accent)" stroke="none" />
            </g>
          )}
          {toppedOut && bh > 4 && (
            <g>
              <line x1={bx + bw / 2} y1={top} x2={bx + bw / 2} y2={top - spireH} stroke="var(--steel)" strokeWidth="2.5" />
              <path d={`M${bx + bw / 2} ${top - spireH} l14 4 l-14 4 z`} fill="var(--accent)" />
            </g>
          )}
          {/* ground */}
          <rect x={0} y={groundY} width={w} height={h - groundY} fill="var(--ground)" />
          <rect x={0} y={groundY} width={w} height={3} fill="var(--steel)" opacity="0.6" />
        </g>

        {/* current height */}
        <g aria-hidden="true">
          <text x={bx + bw / 2} y={Math.max(topPad + 2, top - labelLift)} textAnchor="middle" className="tower-ft">
            {fmtInt(shown)} ft
          </text>
        </g>
      </svg>
    </div>
  );
}
