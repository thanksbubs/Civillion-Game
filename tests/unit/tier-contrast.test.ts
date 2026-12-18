import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Tier badges carry text on a tier-coloured fill; hold them to WCAG AAA (7:1) in both themes.
const css = readFileSync(join(import.meta.dirname, "../../src/styles/tokens.css"), "utf8");
const block = (sel: RegExp) => css.slice(css.search(sel)).split(/\n}\n/)[0] ?? "";
const vars = (src: string) => Object.fromEntries([...src.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)].map((m) => [m[1], m[2]]));
const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
};

describe("tier badge contrast", () => {
  const dark = vars(block(/:root\s*{/));
  const light = { ...dark, ...vars(block(/\[data-theme="light"\]\s*{/)) };
  for (const [theme, v] of [["dark", dark], ["light", light]] as const)
    for (let t = 0; t <= 5; t++)
      it(`${theme} tier ${t} is at least 7:1`, () => {
        const fill = v[`t${t}-badge`] ?? v[`t${t}`];
        const ink = v[`t${t}-ink`];
        expect(fill && ink, `tokens for tier ${t}`).toBeTruthy();
        expect(ratio(fill!, ink!)).toBeGreaterThanOrEqual(7);
      });
});
