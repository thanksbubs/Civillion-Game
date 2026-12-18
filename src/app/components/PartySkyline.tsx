import { useId, useRef } from "react";
import { feetFor } from "../../engine/scoring.ts";
import { useTween } from "../hooks/useTween.ts";
import { Backdrop, FLOOR_FT, useSize } from "./Scene.tsx";

export interface SkylinePlayer {
  id: string;
  name: string;
  points: number;
  out: boolean;
  turn: boolean;
}

const f1 = (n: number) => Math.round(n * 10) / 10;
const ROWS = 6;
const BAYS = 4;
/** Lit windows, the same for every tower but shifted per player so neighbours don't look cloned. */
const CELLS = Array.from({ length: ROWS * BAYS }, (_, i) => ((i * 7 + 3) % 11) / 11);

/**
 * Hard Hat Party's stage: the dusk city with one tower per player, side by side on a shared scale.
 * Every valid answer adds its tier's points (1 pt = 4 ft); the player on the clock has the crane.
 * Decorative: the seat list beside it carries names, hard hats and turns for assistive tech.
 */
export function PartySkyline({ players, dusk = 0 }: { players: SkylinePlayer[]; dusk?: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const box = useRef<HTMLDivElement>(null);
  const { w, h } = useSize(box);
  const narrow = w < 600;
  const groundY = h - (narrow ? 26 : 34);
  const tallest = Math.max(0, ...players.map((p) => feetFor(p.points)));
  // the scale starts close in, so a first answer already reads as a building
  const view = useTween(Math.max(80, tallest * 1.15), 1100);
  const room = narrow ? 34 : 46; // crane above the tallest tower
  const ppf = Math.max(0.01, (groundY - room) / view);
  const slot = w / Math.max(1, players.length);
  const bw = Math.min(slot * 0.55, narrow ? 56 : 96);
  return (
    <div className={`party-skyline ${narrow ? "scene-narrow" : ""}`} ref={box} aria-hidden="true">
      {w > 0 && h > 0 && (
        <svg className="scene" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          <Backdrop w={w} groundY={groundY} uid={uid} narrow={narrow} dusk={dusk} />
          {/* the city steps back so the players' towers read first */}
          <rect className="party-haze" width={w} height={groundY} />
          <rect x="0" y={groundY} width={w} height={h - groundY} fill="var(--ground)" />
          <rect x="0" y={groundY} width={w} height="2" fill="var(--ground-line)" />
          {players.map((p, i) => (
            <Tower
              key={p.id}
              p={p}
              i={i}
              uid={uid}
              cx={slot * (i + 0.5)}
              bw={bw}
              groundY={groundY}
              ppf={ppf}
              narrow={narrow}
              maxLabel={slot - 8}
            />
          ))}
        </svg>
      )}
    </div>
  );
}

function Tower({
  p,
  i,
  uid,
  cx,
  bw,
  groundY,
  ppf,
  narrow,
  maxLabel,
}: {
  p: SkylinePlayer;
  i: number;
  uid: string;
  cx: number;
  bw: number;
  groundY: number;
  ppf: number;
  narrow: boolean;
  maxLabel: number;
}) {
  const ft = useTween(feetFor(p.points), 1100);
  const rising = ft < feetFor(p.points) - 0.01;
  // whole floors at a time while rising, like the play stage
  const shown = rising ? Math.floor(ft / FLOOR_FT) * FLOOR_FT : ft;
  const x0 = cx - bw / 2;
  const bh = shown * ppf;
  const top = groundY - bh;
  const rowPx = Math.max(5, FLOOR_FT * ppf);
  const bayW = bw / BAYS;
  const pid = `pw${uid}${i}`;
  const label = p.name.length * (narrow ? 6.2 : 7) > maxLabel ? `${p.name.slice(0, Math.max(3, Math.floor(maxLabel / 7) - 1))}…` : p.name;
  const mastH = narrow ? 22 : 30;
  const jib = Math.min(bw * 0.9, narrow ? 30 : 48);
  return (
    <g className={`ptower ${p.out ? "ptower-out" : ""} ${p.turn ? "ptower-turn" : ""}`}>
      <defs>
        <pattern
          id={pid}
          patternUnits="userSpaceOnUse"
          width={bw}
          height={rowPx * ROWS}
          patternTransform={`translate(${f1(x0)} ${f1(groundY)})`}
        >
          <rect width={bw} height={rowPx * ROWS} fill="var(--glass)" />
          {CELLS.map((v, k) => {
            const lit = (v + i * 0.37) % 1;
            return lit < 0.5 ? (
              <rect
                key={k}
                x={(k % BAYS) * bayW + 1}
                y={Math.floor(k / BAYS) * rowPx + 1}
                width={Math.max(0.5, bayW - 2)}
                height={Math.max(0.5, rowPx - 2)}
                fill={lit < 0.32 ? "var(--lit)" : "var(--glass-2)"}
                opacity={lit < 0.32 ? 0.95 : 0.6}
              />
            ) : null;
          })}
        </pattern>
      </defs>
      {/* the slab: every player starts on a poured foundation */}
      <rect x={f1(x0 - 4)} y={groundY - 4} width={f1(bw + 8)} height="4" fill="var(--concrete)" stroke="var(--steel)" strokeWidth="1" />
      {bh > 0.5 && (
        <>
          <rect x={f1(x0)} y={f1(top)} width={f1(bw)} height={f1(bh - 4)} fill={`url(#${pid})`} />
          <rect x={f1(x0)} y={f1(top)} width={f1(bw)} height={f1(bh - 4)} fill="none" stroke="var(--steel)" strokeWidth="1.6" />
        </>
      )}
      {p.turn && !p.out && (
        <g className="pcrane" stroke="var(--crane)" fill="none" strokeWidth="1.4">
          <line x1={cx + bw * 0.2} y1={top - 4} x2={cx + bw * 0.2} y2={top - 4 - mastH} />
          <line x1={cx + bw * 0.2 - jib * 0.4} y1={top - 4 - mastH} x2={cx + bw * 0.2 + jib} y2={top - 4 - mastH} strokeWidth="2" />
          <line
            x1={cx + bw * 0.2 + jib * 0.7}
            y1={top - 4 - mastH}
            x2={cx + bw * 0.2 + jib * 0.7}
            y2={top - 4 - mastH * 0.45}
            stroke="var(--steel)"
            strokeWidth="0.8"
          />
          <circle className="beacon" cx={cx + bw * 0.2 + jib} cy={top - 4 - mastH} r="2.2" fill="var(--obstruction)" stroke="none" />
        </g>
      )}
      <text className="ptower-name" x={f1(cx)} y={groundY + (narrow ? 17 : 22)} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}
