import { memo } from "react";
import { f1, rng, roof } from "./Scene.tsx";

const W = 1600;
const H = 520;
const GROUND = 500;

/**
 * A wide, translucent city that stays put behind a long page while it scrolls (Results).
 * Two layers of towers with varied rooftops, a cable-stayed bridge, a stadium arch, a dome,
 * a water tower and a radio mast, all as silhouettes. Decorative only.
 */
export const CityPanorama = memo(function CityPanorama() {
  const r = rng(41);
  const far: string[] = [];
  const near: string[] = [];
  const windows: [number, number][] = [];
  for (const [out, hmax, gap] of [
    [far, 300, 4],
    [near, 220, 10],
  ] as const) {
    let x = -10;
    while (x < W) {
      const bw = 26 + r() * 64;
      const bh = 40 + r() * hmax;
      const y = GROUND - bh;
      // leave room for the bridge (left) and the stadium (right) in the near layer
      if (out === near && ((x > 150 && x < 520) || (x > 1180 && x < 1420))) {
        x += 60;
        continue;
      }
      out.push(`M${f1(x)} ${f1(y)}h${f1(bw)}V${GROUND}H${f1(x)}z`);
      const top = roof(r, x, y, bw, bh);
      if (top) out.push(top);
      if (out === near) for (let k = 0; k < 6; k++) windows.push([x + 4 + r() * (bw - 10), y + 8 + r() * (bh - 20)]);
      x += bw + gap + r() * 14;
    }
  }

  // cable-stayed bridge: two pylons, fans of stays, a deck
  const deckY = GROUND - 70;
  const pylons = [250, 420];
  const cables: string[] = [];
  for (const px of pylons)
    for (let i = 1; i <= 6; i++) {
      cables.push(`M${px} ${deckY - 140 + i * 6}L${px - i * 15} ${deckY}`);
      cables.push(`M${px} ${deckY - 140 + i * 6}L${px + i * 15} ${deckY}`);
    }
  // stadium with an arch over it, a dome, a water tower, a radio mast
  const civic = [
    `M1190 ${GROUND}v-60q110 -30 220 0v60z`,
    `M700 ${GROUND - 150}a54 54 0 0 1 108 0z M748 ${GROUND - 204}h12v-24h-12z`,
    `M960 ${GROUND - 120}h4v120h-4z M996 ${GROUND - 120}h4v120h-4z M950 ${GROUND - 120}h60v-34q-30 -16 -60 0z`,
    `M1110 ${GROUND}l14 -330l14 330z M1123 ${GROUND - 330}h2v-40h-2z`,
  ];

  return (
    <svg className="panorama" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="panorama-far" d={far.join(" ")} />
      <path className="panorama-near" d={near.join(" ")} />
      <path className="panorama-civic" d={civic.join(" ")} />
      <path className="panorama-cables" d={cables.join(" ")} />
      <path className="panorama-arch" d={`M1180 ${GROUND - 60}q120 -190 240 0`} />
      <path className="panorama-near" d={`M150 ${deckY}h370v6h-370z`} />
      {pylons.map((px) => (
        <path key={px} className="panorama-near" d={`M${px - 5} ${GROUND}V${deckY - 150}h10V${GROUND}z`} />
      ))}
      <g className="panorama-lit">
        {windows.map(([x, y], i) => (
          <rect key={i} x={f1(x)} y={f1(y)} width="3" height="4" />
        ))}
      </g>
      <rect className="panorama-near" x="0" y={GROUND} width={W} height={H - GROUND} />
    </svg>
  );
});
