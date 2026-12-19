import { memo, useId, useLayoutEffect, useMemo, useState, type CSSProperties, type RefObject } from "react";
import { type Milestone, fmtInt, milestoneNext, milestonePassed } from "../../engine/scoring.ts";
import { useTween } from "../hooks/useTween.ts";
import { FLOOR_FT } from "../lib/buildTiming.ts";

/**
 * The play scene: a dusk skyline with the player's tower in the centre, a climbing tower crane,
 * landmark datum lines and, once the tower is tall, a few birds. Drawn as one SVG behind the UI.
 * All colours come from tokens (src/styles/tokens.css), so light mode is the same drawing at first light.
 *
 * Motion (global.css, "scene motion"): new height goes up a floor at a time with each new floor
 * flashing as its lights come on, the crane trolley runs out and back while floors rise, obstruction
 * lights blink, clouds drift, skyline windows flicker and birds wheel past tall towers. Reduced motion
 * turns all of it off and the tower appears at its new height in one step.
 */

export { FLOOR_FT };
const LABEL_GAP = 18;
const LABEL_GAP_NARROW = 34;
/** Towers this tall get setbacks. */
export const SETBACK_FT = 1500;

export type SceneMode = "answer" | "build" | "done";

export interface SceneLayout {
  w: number;
  h: number;
  groundY: number;
  /** pixels per foot */
  ppf: number;
  towerCx: number;
  bw: number;
  /** tower height being drawn this frame */
  shownFt: number;
  /** tower height the tween is heading to */
  targetFt: number;
  /** y of the tower top this frame */
  topY: number;
  /** space reserved at the top for the HUD */
  topInset: number;
  narrow: boolean;
  /** floors are still going up */
  rising: boolean;
  /** height the curtain wall has reached (it follows the bare steel up) */
  cladFt: number;
}

/** Measures an element's content box. */
export function useSize(ref: RefObject<HTMLElement | null>): { w: number; h: number } {
  const [size, setSize] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // measure before the first paint so the scene never flashes empty
    const r = el.getBoundingClientRect();
    setSize({ w: Math.round(r.width), h: Math.round(r.height) });
    const ro = new ResizeObserver(([e]) => {
      if (!e) return;
      setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

/**
 * Camera for the scene. While answering, the tower stands behind the box; while building,
 * narrow screens keep the top 40 % clear for the reveal board.
 */
export function useSceneLayout(
  size: { w: number; h: number },
  ft: number,
  milestones: readonly Milestone[],
  mode: SceneMode,
  topInset: number,
  /** horizontal position of the tower, as a fraction of the width */
  cx = 0.5,
  /** build the tower up from the ground on first render (the Results topping-out) */
  rise = false,
  /** how long new floors take to go up (see lib/buildTiming.ts) */
  ms = 1100,
): SceneLayout {
  const { w, h } = size;
  const narrow = w < 600;
  const groundY = h - (narrow ? 44 : 60);
  const craneRoom = narrow ? 70 : 96;
  const usable = Math.max(1, groundY - topInset - craneRoom);
  const next = milestoneNext(milestones, ft);
  const fill = mode === "build" && narrow ? 0.5 : mode === "answer" ? 0.7 : 0.82;
  const viewTarget = Math.max(ft / fill, (next?.ft ?? 0) * 1.04, 260);
  const view = useTween(viewTarget, 1100);
  const riseMs = rise ? 1800 : ms;
  // floors go up slowly at first, then quickly, then land gently
  const tweenFt = useTween(ft, riseMs, rise ? 0 : undefined, "inOut");
  // the glass goes on a few floors behind the steel and catches up once the frame stops
  const cladTween = useTween(ft, Math.round(riseMs * 1.35), rise ? 0 : undefined, "inOut");
  const rising = tweenFt < ft - 0.01;
  // whole floors at a time while rising
  const shownFt = rising ? Math.floor(tweenFt / FLOOR_FT) * FLOOR_FT : ft;
  const cladFt = Math.min(shownFt, cladTween < ft - 0.01 ? Math.floor(cladTween / FLOOR_FT) * FLOOR_FT : ft);
  const ppf = usable / Math.max(1, view);
  // short scenes (page banners) keep the tower slender rather than a wide low block
  const bw = Math.round(Math.min(Math.max(w * 0.24, 84), 168, Math.max(40, usable * 0.5)));
  return {
    w,
    h,
    groundY,
    ppf,
    towerCx: Math.round(w * cx),
    bw,
    shownFt,
    targetFt: ft,
    topY: groundY - shownFt * ppf,
    topInset,
    narrow,
    rising,
    cladFt,
  };
}

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}
export const f1 = (n: number) => Math.round(n * 10) / 10;

/**
 * A rooftop for a background building, so the skyline reads as a city rather than a bar chart:
 * setbacks, a spire, a pitched crown, a water tank on legs, a plant room, a slanted top, or nothing.
 */
export function roof(r: () => number, x: number, y: number, bw: number, bh: number): string | null {
  const kind = Math.floor(r() * 9);
  const cx = x + bw / 2;
  switch (kind) {
    case 0: {
      // two setbacks
      const a = Math.min(bh * 0.16, 26);
      return `M${f1(x + bw * 0.12)} ${f1(y)}h${f1(bw * 0.76)}v${f1(-a)}h${f1(-bw * 0.76)}z M${f1(x + bw * 0.28)} ${f1(y - a)}h${f1(bw * 0.44)}v${f1(-a * 0.7)}h${f1(-bw * 0.44)}z`;
    }
    case 1: {
      // spire with a mast
      const sh = Math.min(bh * 0.45, 46);
      return `M${f1(cx - bw * 0.16)} ${f1(y)}L${f1(cx)} ${f1(y - sh)}L${f1(cx + bw * 0.16)} ${f1(y)}z M${f1(cx - 0.6)} ${f1(y - sh)}h1.2v${f1(-sh * 0.35)}h-1.2z`;
    }
    case 2:
      // pitched crown
      return `M${f1(x)} ${f1(y)}L${f1(cx)} ${f1(y - Math.min(bw * 0.38, 22))}L${f1(x + bw)} ${f1(y)}z`;
    case 3: {
      // water tank on legs, off centre
      const tx = x + bw * (0.2 + r() * 0.45);
      return `M${f1(tx)} ${f1(y)}v-5h1v5z M${f1(tx + 6)} ${f1(y)}v-5h1v5z M${f1(tx - 1)} ${f1(y - 5)}h9v-6l-4.5 -3l-4.5 3z`;
    }
    case 4:
      // plant room
      return `M${f1(x + bw * 0.22)} ${f1(y)}h${f1(bw * 0.5)}v-6h${f1(-bw * 0.5)}z`;
    case 5:
      // slanted top
      return `M${f1(x)} ${f1(y)}L${f1(x + bw)} ${f1(y - Math.min(bw * 0.45, 26))}L${f1(x + bw)} ${f1(y)}z`;
    case 6:
      // antenna
      return `M${f1(x + bw * 0.4)} ${f1(y)}h2v-12h-2z`;
    default:
      return null;
  }
}

/** Background city, stars and clouds. Depends only on the size, so it is drawn once per resize. */
export const Backdrop = memo(function Backdrop({
  w,
  groundY,
  uid,
  narrow,
  dusk,
}: {
  w: number;
  groundY: number;
  uid: string;
  narrow: boolean;
  dusk: number;
}) {
  const r = rng(narrow ? 11 : 5);
  const sunX = w * (narrow ? 0.84 : 0.94);
  // low in the sky, but never clipped by the top of a short scene (page banners)
  const sunY = Math.max(groundY * (narrow ? 0.3 : 0.16), narrow ? 42 : 58);
  const stars = [];
  for (let i = 0; i < Math.round(w / 9); i++)
    stars.push(
      <circle
        key={i}
        cx={f1(r() * w)}
        cy={f1(r() * groundY * 0.45)}
        r={f1(0.4 + r() * 0.8)}
        fill="var(--star)"
        opacity={f1(0.25 + r() * 0.5)}
      />,
    );
  const clouds = [];
  for (let i = 0; i < 3; i++) {
    const cx = w * (0.12 + 0.36 * i + r() * 0.08);
    const cy = groundY * (0.16 + r() * 0.22);
    const s = 0.6 + r() * 0.5;
    const d = `M${cx - 46 * s} ${cy} a${14 * s} ${14 * s} 0 0 1 ${22 * s} ${-12 * s} a${18 * s} ${18 * s} 0 0 1 ${34 * s} ${-6 * s} a${15 * s} ${15 * s} 0 0 1 ${26 * s} ${10 * s} a${10 * s} ${10 * s} 0 0 1 ${12 * s} ${8 * s} z`;
    clouds.push(
      <g key={i} className="cloud">
        <path d={d} fill="var(--cloud)" opacity="0.9" />
        <path
          d={`M${cx - 44 * s} ${cy} h${92 * s}`}
          stroke="var(--cloud-warm)"
          strokeWidth={2.5 * s}
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>,
    );
  }
  // Three layers of city, far to near. The near layer has lit windows (a pattern, so it stays cheap).
  const layers: [string, number, boolean][] = [
    ["var(--skyline-far)", 0.42, false],
    ["var(--skyline-mid)", 0.3, false],
    ["var(--skyline-near)", 0.2, true],
  ];
  const blocks = [];
  const flickers = [];
  for (const [fill, hmax, lit] of layers) {
    let x = -10;
    while (x < w) {
      const bw = 18 + r() * 46;
      const bh = (0.05 + r() * hmax) * groundY * 0.9;
      const y = groundY - bh;
      const k = blocks.length;
      blocks.push(<rect key={k} x={f1(x)} y={f1(y)} width={f1(bw)} height={f1(bh)} fill={fill} />);
      const top = roof(r, x, y, bw, bh);
      if (top) blocks.push(<path key={k + "a"} d={top} fill={fill} />);
      if (lit && bh > 16)
        blocks.push(
          <rect
            key={k + "w"}
            x={f1(x + 3)}
            y={f1(y + 5)}
            width={f1(bw - 6)}
            height={f1(bh - 10)}
            fill={`url(#win${uid})`}
          />,
        );
      // a few single windows that switch on and off
      if (lit && bh > 30 && r() < 0.45)
        flickers.push(
          <rect
            key={k}
            x={f1(x + 4 + Math.floor(r() * Math.max(1, (bw - 10) / 6)) * 6)}
            y={f1(y + 8 + Math.floor(r() * ((bh - 20) / 7)) * 7)}
            width="2.4"
            height="3"
            fill="var(--skyline-lit)"
          />,
        );
      x += bw + 2 + r() * 8;
    }
  }
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id={`sky${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--sky-top)" />
          <stop offset="0.62" stopColor="var(--sky-mid)" />
          <stop offset="1" stopColor="var(--sky-bottom)" />
        </linearGradient>
        <pattern id={`win${uid}`} width="36" height="42" patternUnits="userSpaceOnUse">
          {[
            [1, 0],
            [13, 7],
            [25, 7],
            [7, 14],
            [19, 21],
            [31, 28],
            [1, 35],
            [13, 35],
          ].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="2.4" height="3" fill="var(--skyline-lit)" opacity={0.55 + (i % 3) * 0.2} />
          ))}
        </pattern>
      </defs>
      <rect width={w} height={groundY} fill={`url(#sky${uid})`} />
      {/* the sky deepens a little with every prompt */}
      <rect className="dusk" width={w} height={groundY} fill="var(--sky-top)" style={{ opacity: f1(dusk * 0.4) }} />
      {stars}
      <ellipse cx={w * 0.18} cy={groundY} rx={w * 0.7} ry={groundY * 0.18} fill="var(--sky-glow)" opacity="0.22" />
      {/* first light: a low sun with a slow glow (transparent at dusk); on wide screens it sits
          past the right edge of the centred panels, high enough to clear them */}
      <g className="sun">
        <circle cx={f1(sunX)} cy={f1(sunY)} r={narrow ? 34 : 48} fill="var(--sun-glow)" />
        <circle cx={f1(sunX)} cy={f1(sunY)} r={narrow ? 15 : 20} fill="var(--sun)" />
      </g>
      {clouds}
      {/* air traffic: one airliner each way, high over the city, nav lights on */}
      <g className="planes">
        {[
          { y: groundY * (narrow ? 0.2 : 0.12), dir: 1 },
          { y: groundY * (narrow ? 0.33 : 0.26), dir: -1 },
        ].map((p, i) => (
          <g
            key={i}
            className={p.dir > 0 ? "plane plane-east" : "plane plane-west"}
            style={{ "--fly": `${f1(w + 160)}px` } as CSSProperties}
          >
            <g
              transform={
                p.dir > 0
                  ? `translate(-80 ${f1(p.y)}) scale(${narrow ? 1 : 1.4})`
                  : `translate(${f1(w + 80)} ${f1(p.y)}) scale(${narrow ? -0.8 : -1.1} ${narrow ? 0.8 : 1.1})`
              }
            >
              <path
                d="M0 0h22q5 0 7 2.2q-2 2.2-7 2.2h-22z M9 2.6l6 7h3.4l-3-7z M10 1.2l4-4.5h2.6l-2.2 4.5z M0 0l-2.6-6h3.2l4 6z"
                fill="var(--plane)"
              />
              <circle className="nav" cx="13" cy="9.4" r="0.9" fill="var(--obstruction)" />
              <circle className="strobe" cx="-1.6" cy="-5.6" r="1" fill="var(--star)" />
            </g>
          </g>
        ))}
      </g>
      <g className="city">{blocks}</g>
      <g className="flickers">{flickers}</g>
      {/* first light: a flock low over the city at any height (hidden at dusk) */}
      <g className="birds birds-low" fill="none" stroke="var(--bird)" strokeWidth="1.2" strokeLinecap="round">
        {Array.from({ length: 4 }, (_, i) => {
          const bx = w * (narrow ? 0.68 : 0.86) + i * 13 + r() * 14;
          const yy = groundY * 0.62 + r() * 18;
          const sz = 2.6 + r() * 1.6;
          return (
            <path
              key={i}
              d={`M${f1(bx - sz)} ${f1(yy - sz * 0.6)} Q${f1(bx - sz * 0.4)} ${f1(yy - sz * 0.9)} ${f1(bx)} ${f1(yy)} Q${f1(bx + sz * 0.4)} ${f1(yy - sz * 0.9)} ${f1(bx + sz)} ${f1(yy - sz * 0.6)}`}
            />
          );
        })}
      </g>
    </g>
  );
});

/** Lit and tinted bays for the curtain wall: 8 bays × 7 floors, repeated up the tower. */
const BAYS = 8;
const WALL_ROWS = 7;
const WALL_CELLS = (() => {
  const r = rng(23);
  const out: { b: number; f: number; lit: boolean }[] = [];
  for (let f = 0; f < WALL_ROWS; f++)
    for (let b = 0; b < BAYS; b++) {
      const v = r();
      if (v < 0.42) out.push({ b, f, lit: true });
      else if (v < 0.6) out.push({ b, f, lit: false });
    }
  return out;
})();

/**
 * Street life in front of the site: a dump truck and a mixer drive through, an excavator digs by the
 * hoarding. Under reduced motion the trucks stay parked where they are drawn and the arm stops.
 */
const Traffic = memo(function Traffic({
  w,
  h,
  groundY,
  siteL,
  siteR,
  narrow,
}: {
  w: number;
  h: number;
  groundY: number;
  siteL: number;
  siteR: number;
  narrow: boolean;
}) {
  const street = Math.max(0, h - groundY);
  if (street < 24 || w < 300) return null;
  const s = narrow ? 1 : 1.55;
  const road = groundY + street * 0.72;
  const truckX = Math.max(16, siteL * 0.35);
  const mixerX = Math.min(w - 60, siteR + (w - siteR) * 0.5);
  const digX = siteR + 18 < w - 70 ? siteR + 14 : siteL - 70 > 10 ? siteL - 70 : -1;
  const drive = (x: number, dir: 1 | -1): CSSProperties =>
    ({
      "--from": `${f1(dir > 0 ? -(x + 60) : w - x + 60)}px`,
      "--to": `${f1(dir > 0 ? w - x + 60 : -(x + 60))}px`,
    }) as CSSProperties;
  return (
    <g className="traffic" aria-hidden="true">
      <rect x="0" y={f1(road + 1)} width={w} height="1.2" fill="var(--ground-line)" opacity="0.6" />
      <g className="vehicle vehicle-east" style={drive(truckX, 1)}>
        <g transform={`translate(${f1(truckX)} ${f1(road)}) scale(${s})`}>
          <path d="M0 -14h21l-1 10h-18z" fill="var(--crane)" />
          <path d="M22 -12h6l3 4v4h-9z" fill="var(--crane)" />
          <rect x="25.5" y="-11" width="3" height="3" fill="var(--glass-2)" />
          <rect x="0" y="-4.5" width="31" height="2.2" fill="var(--steel)" />
          <circle cx="6" cy="-1.8" r="2.6" fill="var(--steel)" />
          <circle cx="25" cy="-1.8" r="2.6" fill="var(--steel)" />
          <circle cx="31" cy="-6" r="0.9" fill="var(--lit)" />
        </g>
      </g>
      <g className="vehicle vehicle-west" style={drive(mixerX, -1)}>
        <g transform={`translate(${f1(mixerX)} ${f1(road)}) scale(${-s} ${s})`}>
          <ellipse cx="11" cy="-9.5" rx="9.5" ry="5.6" transform="rotate(-14 11 -9.5)" fill="var(--concrete)" />
          <path
            className="drum-fin"
            d="M4 -12l6 7 M10 -15l6 8 M16 -16l4 6"
            stroke="var(--ground-line)"
            strokeWidth="1"
          />
          <path d="M22 -12h6l3 4v4h-9z" fill="var(--crane)" />
          <rect x="25.5" y="-11" width="3" height="3" fill="var(--glass-2)" />
          <rect x="0" y="-4.5" width="31" height="2.2" fill="var(--steel)" />
          <circle cx="5" cy="-1.8" r="2.6" fill="var(--steel)" />
          <circle cx="11" cy="-1.8" r="2.6" fill="var(--steel)" />
          <circle cx="25" cy="-1.8" r="2.6" fill="var(--steel)" />
          <circle cx="31" cy="-6" r="0.9" fill="var(--lit)" />
        </g>
      </g>
      {digX > 0 && (
        <g transform={`translate(${f1(digX)} ${f1(road)}) scale(${s})`}>
          <rect x="0" y="-4" width="26" height="4" rx="2" fill="var(--steel)" />
          <path d="M3 -5h16v-9h-6l-2 3h-8z" fill="var(--crane)" />
          <rect x="13.5" y="-13" width="4" height="4" fill="var(--glass-2)" />
          <g className="dig-arm" style={{ transformOrigin: "4px -10px" }}>
            <path d="M4 -10l-10 -10l-2 2l10 9z" fill="var(--crane)" />
            <path d="M-7 -19l-6 12l2 1l6 -12z" fill="var(--crane)" />
            <path d="M-13 -7l-4 3l5 2l1 -4z" fill="var(--steel)" />
          </g>
        </g>
      )}
    </g>
  );
});

export function Scene({
  layout,
  milestones,
  mode,
  datums = true,
  dusk = 0,
  celebrate = null,
  className,
}: {
  layout: SceneLayout;
  milestones: readonly Milestone[];
  mode: SceneMode;
  /** tier of the answer just built (build mode): rarer answers get a fuller finish */
  celebrate?: number | null;
  /** landmark datum lines and labels */
  datums?: boolean;
  /** 0–1: how far the evening has gone (deepens the sky) */
  dusk?: number;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { w, h, groundY, ppf, towerCx, bw, shownFt, targetFt, topY, topInset, narrow, rising, cladFt } = layout;
  // Each new height remounts the hook so its settling swing plays out in full after the trolley stops.
  const [swing, setSwing] = useState({ ft: targetFt, n: rising ? 1 : 0 });
  if (swing.ft !== targetFt) setSwing({ ft: targetFt, n: swing.n + 1 });
  // On phones the reveal board covers the top of the scene while building: no labels under it.
  const labelTop = narrow && mode === "build" ? topInset + 200 : topInset + 8;
  const ft = targetFt;
  const next = milestoneNext(milestones, ft);
  const passed = milestonePassed(milestones, ft);

  const labels = useMemo(() => {
    // Results names the landmark just passed ("Taller than the CN Tower"), so there it outranks the next one.
    const [first, second] = mode === "done" ? [passed, next] : [next, passed];
    const pri = (m: Milestone) => (m === first ? -2 : m === second ? -1 : Math.abs(m.ft - ft));
    const kept: { m: Milestone; y: number }[] = [];
    for (const m of [...milestones].sort((a, b) => pri(a) - pri(b))) {
      const y = groundY - m.ft * ppf;
      if (y < labelTop || y > groundY - 14) continue;
      if (kept.some((k) => Math.abs(k.y - y) < (narrow ? LABEL_GAP_NARROW : LABEL_GAP))) continue;
      kept.push({ m, y });
    }
    return kept;
  }, [milestones, next, passed, ft, groundY, ppf, labelTop, narrow, mode]);

  if (w < 10 || h < 10) return <div className={`scene ${className ?? ""}`} />;

  const bh = Math.max(0, shownFt * ppf);
  const top = topY;
  const x0 = towerCx - bw / 2;
  const floorPx = FLOOR_FT * ppf;
  // On very tall towers group floors so each curtain-wall row stays a readable 5 px.
  const fstep = floorPx < 5 ? Math.ceil(5 / floorPx) : 1;
  const rowPx = floorPx * fstep;
  // On Results the crane stays until the tower tops out, then the spire goes on.
  const building = mode !== "done" || rising;
  const frameFloors = 2;
  const podH = Math.min(bh, Math.max(floorPx * 3, 18));
  // Bare steel at the top: two floors while the crane is up, more while the glass is still catching up.
  const bareH = Math.max(0, (shownFt - cladFt) * ppf);
  const frameH = building
    ? Math.min(Math.max(bh - podH, 0), Math.max(Math.min(bh * 0.2, floorPx * frameFloors), bareH))
    : 0;
  // After a build (or the Results topping-out) the finish plays once the floors have landed.
  const settled = (mode === "build" || mode === "done") && !rising && swing.n > 0;
  const tier = settled ? (celebrate ?? -1) : -1;
  const wallTop = top + frameH;
  const bayW = bw / BAYS;
  const labelX = x0 - 14;
  const ghostH = Math.max(0, (targetFt - shownFt) * ppf);
  // Supertall towers step in as they rise (setbacks), like real ones: full width to 55 %, then 6 bays, then 4.
  const tiers: { y0: number; y1: number; bays: number }[] = [];
  const steps: [number, number][] =
    shownFt >= SETBACK_FT
      ? [
          [0, 8],
          [0.55, 6],
          [0.8, 4],
        ]
      : [[0, 8]];
  steps.forEach(([from, bays], i) => {
    const y0 = i === 0 ? groundY - podH : groundY - from * bh;
    const y1 = i === steps.length - 1 ? wallTop : groundY - steps[i + 1]![0] * bh;
    if (y0 > y1) tiers.push({ y0, y1, bays });
  });
  const topBays = tiers[tiers.length - 1]?.bays ?? BAYS;
  const bwT = topBays * bayW;
  const xT = towerCx - bwT / 2;

  // Crane (climbs with the building).
  let crane = null;
  const mastH = Math.max(46, Math.min(90, h * 0.09));
  const jt = top - mastH;
  if (building) {
    const mx = xT + bwT * 0.38;
    // The jib swings toward the open side: away from a panel beside the tower (Results on wide screens).
    const flip = towerCx < w * 0.45;
    const jib = Math.min(flip ? mx - 12 : w - mx - 12, bw * (flip ? 1.1 : 1.9));
    const cj = bw * 0.55;
    let zz = `M${mx - 4} ${top}`;
    for (let yy = top, s = 1; yy > jt + 6; yy -= 8, s = -s) zz += ` L${mx + 4 * s} ${yy - 8}`;
    let lat = "";
    for (let xx = mx + 8, s = 0; xx < mx + jib - 4; xx += 9, s ^= 1)
      lat += `M${xx} ${jt + (s ? 0 : 6)} L${xx + 9} ${jt + (s ? 6 : 0)} `;
    const tx = mx + jib * 0.68;
    const trolleyStyle = { "--trolley": `${Math.round(jib * 0.5)}px` } as CSSProperties;
    const hookY = jt + Math.min(mastH * 0.9, 70);
    crane = (
      <g
        className={rising ? "crane crane-slew" : "crane"}
        transform={flip ? `translate(${2 * mx} 0) scale(-1 1)` : undefined}
      >
        <g stroke="var(--crane)" fill="none" strokeWidth="1.6">
          <line x1={mx - 4} y1={top} x2={mx - 4} y2={jt} />
          <line x1={mx + 4} y1={top} x2={mx + 4} y2={jt} />
          <path d={zz} strokeWidth="1" />
        </g>
        {/* the jib slews (turns toward you and back) while floors rise; the hook hangs from the trolley
            and swings like a pendulum, settling after each run */}
        <g className="jib" style={{ transformOrigin: `${f1(mx)}px ${f1(jt)}px` }}>
          <g stroke="var(--crane)" fill="none" strokeWidth="1.6">
            <line x1={mx - cj} y1={jt} x2={mx + jib} y2={jt} strokeWidth="2.2" />
            <line x1={mx - cj} y1={jt + 6} x2={mx + jib} y2={jt + 6} strokeWidth="1.2" />
            <path d={lat} strokeWidth="0.8" />
            <path
              d={`M${mx} ${jt - 18} L${mx + jib * 0.55} ${jt} M${mx} ${jt - 18} L${mx - cj} ${jt}`}
              strokeWidth="1"
            />
            <line x1={mx} y1={jt} x2={mx} y2={jt - 18} strokeWidth="2" />
          </g>
          <rect x={mx - cj} y={jt + 2} width={cj * 0.35} height="10" fill="var(--steel)" />
          <rect x={mx - 10} y={jt + 6} width="10" height="8" fill="var(--crane)" />
          <g className={rising ? "trolley trolley-run" : "trolley"} style={trolleyStyle}>
            <rect x={tx - 4} y={jt + 5} width="8" height="4" fill="var(--steel)" />
            <g
              key={swing.n}
              className={swing.n ? "hook hook-swing" : "hook"}
              style={{ transformOrigin: `${f1(tx)}px ${f1(jt + 9)}px` }}
            >
              <line x1={tx} y1={jt + 9} x2={tx} y2={hookY} stroke="var(--steel)" strokeWidth="0.8" />
              <path
                d={`M${tx - 16} ${hookY} h32 M${tx - 16} ${hookY + 5} h32 M${tx} ${hookY} v5`}
                stroke="var(--steel)"
                strokeWidth="1.6"
              />
              {/* the next piece of steel, slung under the hook while floors go up */}
              {rising && (
                <g className="load">
                  <path
                    d={`M${tx} ${hookY + 5} L${tx - 13} ${hookY + 14} M${tx} ${hookY + 5} L${tx + 13} ${hookY + 14}`}
                    stroke="var(--steel)"
                    strokeWidth="0.7"
                  />
                  <rect x={tx - 15} y={hookY + 14} width="30" height="4" fill="var(--crane)" />
                  <rect x={tx - 15} y={hookY + 18} width="30" height="1.4" fill="var(--steel)" />
                </g>
              )}
            </g>
          </g>
          <circle className="beacon" cx={mx + jib} cy={jt} r="2.6" fill="var(--obstruction)" />
        </g>
        <circle className="beacon beacon-2" cx={mx} cy={jt - 18} r="2.6" fill="var(--obstruction)" />
        {/* a deep cut: the crew runs a flag up the crane */}
        {tier >= 4 && (
          <g className="flag" style={{ transformOrigin: `${f1(mx)}px ${f1(jt - 18)}px` }}>
            <line x1={mx} y1={jt - 18} x2={mx} y2={jt - 40} stroke="var(--steel)" strokeWidth="1.4" />
            <path className="flag-cloth" d={`M${mx} ${jt - 40} l16 4 l-16 5 z`} fill="var(--accent)" />
          </g>
        )}
      </g>
    );
  }

  // Birds once the tower is tall enough to meet them.
  let birds = null;
  if (shownFt >= 300) {
    const r = rng(7);
    // fly between landmark labels, not across their text
    const by0 = Math.max(topInset + 30, groundY - Math.min(shownFt * 0.8, 900) * ppf);
    const clear = (y: number) => !datums || labels.every((l) => Math.abs(l.y - 8 - y) > 24);
    const by = [0, -28, 28, -56, 56, -84, 84].map((d) => by0 + d).find(clear) ?? by0;
    const bx0 = narrow ? x0 + bw + 24 : Math.max(16, x0 - 120);
    birds = (
      <g className="birds" fill="none" stroke="var(--bird)" strokeWidth="1.3" strokeLinecap="round">
        {Array.from({ length: 5 }, (_, i) => {
          const bx = bx0 + i * 14 + r() * 18;
          const yy = by + r() * 26 - 13;
          const s = 3 + r() * 2;
          return (
            <path
              key={i}
              d={`M${f1(bx - s)} ${f1(yy - s * 0.6)} Q${f1(bx - s * 0.4)} ${f1(yy - s * 0.9)} ${f1(bx)} ${f1(yy)} Q${f1(bx + s * 0.4)} ${f1(yy - s * 0.9)} ${f1(bx + s)} ${f1(yy - s * 0.6)}`}
            />
          );
        })}
      </g>
    );
  }

  return (
    <div className={`scene ${narrow ? "scene-narrow" : ""} ${className ?? ""}`} aria-hidden="true">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} focusable="false">
        <Backdrop w={w} groundY={groundY} uid={uid} narrow={narrow} dusk={dusk} />
        <defs>
          <pattern
            id={`wall${uid}`}
            patternUnits="userSpaceOnUse"
            width={bw}
            height={rowPx * WALL_ROWS}
            patternTransform={`translate(${x0} ${groundY - podH})`}
          >
            <rect width={bw} height={rowPx * WALL_ROWS} fill="var(--glass)" />
            {WALL_CELLS.map((c, i) => (
              <rect
                key={i}
                x={c.b * bayW + 1}
                y={c.f * rowPx + 1}
                width={Math.max(0.5, bayW - 2)}
                height={Math.max(0.5, rowPx - 2)}
                fill={c.lit ? "var(--lit)" : "var(--glass-2)"}
                opacity={c.lit ? 0.95 : 0.6}
              />
            ))}
            {Array.from({ length: WALL_ROWS }, (_, f) => (
              <rect key={f} y={f * rowPx} width={bw} height="0.6" fill="var(--steel)" opacity="0.55" />
            ))}
            {Array.from({ length: BAYS - 1 }, (_, b) => (
              <rect
                key={b}
                x={(b + 1) * bayW - 0.4}
                width={(b + 1) % 2 ? 0.6 : 1.2}
                height={rowPx * WALL_ROWS}
                fill="var(--steel)"
                opacity="0.5"
              />
            ))}
          </pattern>
        </defs>

        {/* landmark datum lines */}
        <g className="datums">
          {datums &&
            labels
              // no label where the crane's jib and counter-jib run (they would cross the text)
              .filter(({ y }) => !building || y < jt - 22 || y > jt + 30)
              .map(({ m, y }) => {
                const isNext = m === next;
                const done = m.ft <= shownFt;
                return (
                  <g key={m.name} className={isNext ? "datum datum-next" : done ? "datum datum-done" : "datum"}>
                    <line x1="0" x2={w} y1={y} y2={y} strokeDasharray={isNext ? "6 4" : "2 4"} />
                    {narrow ? (
                      <text x={labelX} y={y - 5} textAnchor="end">
                        <tspan>
                          {done ? "✓ " : ""}
                          {m.short}
                        </tspan>
                        <tspan x={labelX} dy="17" className="datum-ft">
                          {fmtInt(m.ft)} ft
                        </tspan>
                      </text>
                    ) : (
                      <text x={labelX} y={y - 5} textAnchor="end">
                        {done ? "✓ " : ""}
                        {m.name}, {fmtInt(m.ft)} ft
                      </text>
                    )}
                  </g>
                );
              })}
        </g>

        {birds}

        <defs>
          <clipPath id={`tw${uid}`}>
            {tiers.map((t, i) => (
              <rect key={i} x={towerCx - (t.bays * bayW) / 2} y={t.y1} width={t.bays * bayW} height={t.y0 - t.y1} />
            ))}
          </clipPath>
          <linearGradient id={`sweep${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--lit)" stopOpacity="0" />
            <stop offset="0.5" stopColor="var(--lit)" stopOpacity="0.85" />
            <stop offset="1" stopColor="var(--lit)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* the tower (and its crane) settle with a small sway once the floors land; more for a rarer answer */}
        <g
          className={settled ? "tower-sway" : undefined}
          style={
            {
              transformOrigin: `${f1(towerCx)}px ${f1(groundY)}px`,
              "--sway": `${(0.25 + Math.max(0, tier) * 0.12).toFixed(2)}deg`,
            } as CSSProperties
          }
        >
          {bh > 0 && (
            <g className="tower-body">
              {tiers.map((t, i) => {
                const tw = t.bays * bayW;
                const tx = towerCx - tw / 2;
                return (
                  <g key={i}>
                    <rect x={tx} y={t.y1} width={tw} height={t.y0 - t.y1} fill={`url(#wall${uid})`} />
                    <rect
                      x={tx}
                      y={t.y1}
                      width={tw}
                      height={t.y0 - t.y1}
                      fill="none"
                      stroke="var(--steel)"
                      strokeWidth="2"
                    />
                    {/* the setback: a mechanical floor and a ledge */}
                    {i > 0 && (
                      <rect
                        x={tx - bayW}
                        y={t.y0 - 3}
                        width={tw + 2 * bayW}
                        height="6"
                        fill="var(--concrete)"
                        stroke="var(--steel)"
                        strokeWidth="1.2"
                      />
                    )}
                  </g>
                );
              })}
              {frameH > 6 && (
                <g stroke="var(--steel)">
                  {/* the floor decks behind the bare frame */}
                  <rect
                    x={xT}
                    y={top}
                    width={bwT}
                    height={frameH}
                    fill="var(--skyline-near)"
                    opacity="0.55"
                    stroke="none"
                  />
                  {/* columns on every other bay line */}
                  {Array.from({ length: topBays / 2 + 1 }, (_, i) => (
                    <line
                      key={i}
                      x1={xT + i * 2 * bayW}
                      x2={xT + i * 2 * bayW}
                      y1={top}
                      y2={wallTop}
                      strokeWidth="2.4"
                    />
                  ))}
                  {/* a beam at each floor (grouped on tall towers), the bottom one heavier where the glass starts */}
                  {(() => {
                    const step = Math.max(floorPx, 4);
                    const n = Math.min(40, Math.floor(frameH / step));
                    return Array.from({ length: n + 1 }, (_, k) => {
                      const yy = k === n ? wallTop : top + k * step;
                      return <line key={k} x1={xT} x2={xT + bwT} y1={yy} y2={yy} strokeWidth={k === n ? 3 : 1.6} />;
                    });
                  })()}
                  {/* cross bracing, alternating bays, one storey high */}
                  <path
                    d={Array.from(
                      { length: Math.min(20, Math.max(1, Math.floor(frameH / Math.max(floorPx * 2, 8)))) },
                      (_, k) => {
                        const sh = Math.max(floorPx * 2, 8);
                        const y0 = top + k * sh;
                        const y1 = Math.min(wallTop, y0 + sh);
                        const b = (k % 2) * 2 + 2;
                        return `M${xT + b * bayW} ${y0} L${xT + (b + 2) * bayW} ${y1} M${xT + (b + 2) * bayW} ${y0} L${xT + b * bayW} ${y1}`;
                      },
                    ).join(" ")}
                    strokeWidth="1.1"
                  />
                  <rect
                    x={xT + bwT - bayW * 2}
                    y={top - 3}
                    width={bayW * 1.6}
                    height="3"
                    fill="var(--crane)"
                    stroke="none"
                  />
                </g>
              )}
              {/* welding sparks along the top beam while the steel goes up */}
              {rising && bh > 6 && (
                <g className="sparks">
                  {Array.from({ length: Math.min(8, topBays) }, (_, i) => (
                    <circle
                      key={i}
                      cx={f1(xT + ((i * 3 + 1) % (topBays + 1)) * bayW)}
                      cy={f1(top + 1)}
                      r="1.3"
                      fill="var(--lit)"
                      style={
                        {
                          "--sx": `${((i * 37) % 23) - 11}px`,
                          "--sy": `${8 + ((i * 13) % 9)}px`,
                          animationDelay: `${-((i * 0.17) % 0.55).toFixed(2)}s`,
                        } as CSSProperties
                      }
                    />
                  ))}
                </g>
              )}
              {!building && bh > 6 && (
                <g className="topping">
                  <rect
                    x={xT + bwT * 0.18}
                    y={top - 10}
                    width={bwT * 0.64}
                    height="10"
                    fill="var(--concrete)"
                    stroke="var(--steel)"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={towerCx}
                    y1={top - 10}
                    x2={towerCx}
                    y2={top - 10 - Math.min(40, 8 + bh * 0.08)}
                    stroke="var(--steel)"
                    strokeWidth="2.5"
                  />
                  <circle
                    className="beacon"
                    cx={towerCx}
                    cy={top - 10 - Math.min(40, 8 + bh * 0.08)}
                    r="2.6"
                    fill="var(--obstruction)"
                  />
                </g>
              )}
              <rect
                x={x0 - 14}
                y={groundY - podH}
                width={bw + 28}
                height={podH}
                fill="var(--concrete)"
                stroke="var(--steel)"
                strokeWidth="1.5"
              />
              <rect
                x={x0 - 6}
                y={groundY - podH * 0.66}
                width={bw + 12}
                height={podH * 0.42}
                fill="var(--lit)"
                opacity="0.75"
              />
              <rect x={x0 - 18} y={groundY - podH} width={bw + 36} height="3" fill="var(--steel)" />
            </g>
          )}
          {rising && bh > 0 && (
            <rect
              key={Math.round(shownFt / FLOOR_FT)}
              className="floor-new"
              x={xT}
              y={top}
              width={bwT}
              height={Math.max(2, Math.min(floorPx, bh))}
            />
          )}
          {ghostH > 1 && <rect className="ghost" x={xT} y={top - ghostH} width={bwT} height={ghostH} />}
          {/* a rare answer: the lights run up the whole tower */}
          {tier >= 3 && bh > 20 && (
            <g clipPath={`url(#tw${uid})`}>
              <rect
                key={swing.n}
                className="light-sweep"
                x={x0 - 4}
                y={groundY - 30}
                width={bw + 8}
                height="60"
                fill={`url(#sweep${uid})`}
                style={{ "--sweep": `${f1(-(bh + 30))}px` } as CSSProperties}
              />
            </g>
          )}
          {crane}
        </g>
        {/* the rarest answers: a burst of light over the top */}
        {tier >= 5 && (
          <g className="burst" key={swing.n}>
            {Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * Math.PI * 2;
              const d = 34 + (i % 3) * 14;
              return (
                <circle
                  key={i}
                  cx={f1(towerCx)}
                  cy={f1(top - 24)}
                  r={i % 2 ? 1.6 : 2.2}
                  fill={["var(--lit)", "var(--accent)", "var(--signal)"][i % 3]}
                  style={{ "--bx": `${f1(Math.cos(a) * d)}px`, "--by": `${f1(Math.sin(a) * d)}px` } as CSSProperties}
                />
              );
            })}
          </g>
        )}

        {/* ground and the site hoarding */}
        <rect x="0" y={groundY} width={w} height={Math.max(0, h - groundY)} fill="var(--ground)" />
        <rect x="0" y={groundY} width={w} height="2" fill="var(--ground-line)" />
        <Traffic w={w} h={h} groundY={groundY} siteL={x0 - 40} siteR={x0 + bw + 40} narrow={narrow} />
        <rect
          x={x0 - 40}
          y={groundY - 9}
          width={bw + 80}
          height="9"
          fill="var(--skyline-near)"
          stroke="var(--steel)"
          strokeWidth="0.8"
        />
        {Array.from({ length: 6 }, (_, i) => (
          <rect
            key={i}
            x={x0 - 36 + i * ((bw + 72) / 6)}
            y={groundY - 7}
            width={(bw + 72) / 12}
            height="5"
            fill="var(--crane)"
            opacity="0.85"
          />
        ))}
      </svg>
    </div>
  );
}
