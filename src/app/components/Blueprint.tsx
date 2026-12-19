import { memo } from "react";

/**
 * A drawing sheet behind the lower half of Home: a blueprint grid with a few sheets' worth of
 * linework (a Pratt truss elevation with supports and a dimension string, a wide-flange section,
 * structural grid bubbles, a retaining wall section with soil hatching, a north arrow and a title
 * block). Decorative only; it scales to cover the section and sits behind the content.
 */
export const Blueprint = memo(function Blueprint() {
  // Pratt truss: 8 panels, 60 wide, 70 deep, from x=40 at y=150 (bottom chord)
  const panels = 8;
  const pw = 60;
  const x0 = 470;
  const yb = 150;
  const yt = 80;
  const truss: string[] = [`M${x0} ${yb}h${panels * pw}`, `M${x0 + pw} ${yt}h${(panels - 2) * pw}`];
  truss.push(`M${x0} ${yb}L${x0 + pw} ${yt}`, `M${x0 + panels * pw} ${yb}L${x0 + (panels - 1) * pw} ${yt}`);
  for (let i = 1; i < panels; i++) truss.push(`M${x0 + i * pw} ${yb}V${yt}`);
  for (let i = 1; i < panels / 2; i++) truss.push(`M${x0 + i * pw} ${yt}L${x0 + (i + 1) * pw} ${yb}`);
  for (let i = panels / 2 + 1; i < panels; i++) truss.push(`M${x0 + i * pw} ${yt}L${x0 + (i - 1) * pw} ${yb}`);

  const grid = ["A", "B", "C", "D"];
  return (
    <svg className="blueprint" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="bp-ink" fill="none">
        {/* truss elevation */}
        <path d={truss.join(" ")} />
        <path d={`M${x0} ${yb}l-9 14h18z`} />
        <circle cx={x0 + panels * pw} cy={yb + 5} r="5" />
        <path d={`M${x0 + panels * pw - 10} ${yb + 10}h20`} />
        <path
          className="bp-thin"
          d={`M${x0} ${yb + 34}h${panels * pw} M${x0} ${yb + 26}v16 M${x0 + panels * pw} ${yb + 26}v16`}
        />
        <text x={x0 + (panels * pw) / 2} y={yb + 29} className="bp-text" textAnchor="middle">
          8 PANELS @ 15&apos;-0&quot; = 120&apos;-0&quot;
        </text>
        <text x={x0} y={yt - 22} className="bp-text bp-title">
          TRUSS ELEVATION
        </text>

        {/* wide-flange section */}
        <g transform="translate(1010 70)">
          <path d="M0 0h110v12h-49v116h49v12h-110v-12h49v-116h-49z" />
          <path className="bp-thin" d="M-22 0h14 M-22 140h14 M-15 0v140 M0 162h110 M0 154v16 M110 154v16" />
          <text x="-30" y="74" className="bp-text" textAnchor="end">
            d
          </text>
          <text x="55" y="186" className="bp-text" textAnchor="middle">
            bf
          </text>
          <text x="0" y="-18" className="bp-text bp-title">
            W14x90
          </text>
        </g>

        {/* structural grid */}
        <g className="bp-grid" transform="translate(640 330)">
          {grid.map((g, i) => (
            <g key={g}>
              <path className="bp-dash" d={`M${i * 120} 24V330`} />
              <circle cx={i * 120} cy="12" r="12" />
              <text x={i * 120} y="17" className="bp-text" textAnchor="middle">
                {g}
              </text>
            </g>
          ))}
          {[1, 2, 3].map((n, i) => (
            <g key={n}>
              <path className="bp-dash" d={`M-40 ${90 + i * 100}H380`} />
              <circle cx="-52" cy={90 + i * 100} r="12" />
              <text x="-52" y={95 + i * 100} className="bp-text" textAnchor="middle">
                {n}
              </text>
            </g>
          ))}
        </g>

        {/* retaining wall section with soil hatching */}
        <g className="bp-wall" transform="translate(-20 540)">
          <path d="M60 0h26v190h70v34h-180v-34h84z" />
          <path className="bp-thin" d="M86 0L230 0 M86 40l144 0" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} className="bp-thin" d={`M${92 + i * 16} ${190}l16 -18`} />
          ))}
          <path className="bp-thin" d="M120 20l-6 0l3 -6z M150 12h40" />
          <text x="-24" y="-16" className="bp-text bp-title">
            CANTILEVER WALL
          </text>
        </g>

        {/* north arrow */}
        <g transform="translate(1100 330)">
          <circle r="26" />
          <path d="M0 -34L9 12L0 4L-9 12z" />
          <text y="-42" className="bp-text" textAnchor="middle">
            N
          </text>
        </g>

        {/* title block */}
        <g transform="translate(900 610)">
          <path d="M0 0h280v120h-280z M0 40h280 M0 80h280 M170 40v80" />
          <text x="14" y="27" className="bp-text bp-title">
            CIVILLION
          </text>
          <text x="14" y="66" className="bp-text">
            GENERAL NOTES
          </text>
          <text x="184" y="66" className="bp-text">
            S-101
          </text>
          <text x="14" y="106" className="bp-text">
            SCALE 1/8&quot; = 1&apos;-0&quot;
          </text>
          <text x="184" y="106" className="bp-text">
            REV 0
          </text>
        </g>
      </g>
    </svg>
  );
});
