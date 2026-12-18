/**
 * npm run content:recall [-- --examples N]
 * Robustness check for the matcher: derives natural variants of every answer from the bank itself and reports how
 * many still score that answer. Variants: each distinctive single word of a multi-word answer (unique to it in the
 * prompt), and word-ending swaps (welded ↔ welding ↔ weld, compression ↔ compressive).
 * It measures the matcher, not content coverage (for that, type real player answers with content:try).
 */
import { compilePrompt, match } from "../src/engine/match.ts";
import { tokens } from "../src/engine/normalize.ts";
import { loadPrompts } from "./lib/content.ts";

const ex = Number(process.argv[process.argv.indexOf("--examples") + 1]) || 0;
type Bucket = { n: number; ok: number; wrong: number; miss: string[]; bad: string[] };
const B: Record<string, Bucket> = {};
const bucket = (k: string) => (B[k] ??= { n: 0, ok: 0, wrong: 0, miss: [], bad: [] });

// Typing slips, applied at a seeded position past the first letter: a dropped, doubled, swapped or wrong letter
// (a vowel for a vowel, or a key next to it on a QWERTY keyboard).
const NEAR: Record<string, string> = {
  a: "s", b: "v", c: "x", d: "s", e: "r", f: "d", g: "f", h: "g", i: "o", j: "h", k: "j", l: "k", m: "n",
  n: "m", o: "i", p: "o", q: "w", r: "e", s: "a", t: "r", u: "y", v: "c", w: "e", x: "z", y: "t", z: "x",
};
const VOWEL: Record<string, string> = { a: "e", e: "a", i: "e", o: "a", u: "o" };
let seed = 7;
const rnd = (n: number) => ((seed = (seed * 1103515245 + 12345) % 2147483648), seed % n);
function slip(s: string, kind: number): string | null {
  const idx = [...s].map((c, i) => (i > 0 && /[a-z]/.test(c) ? i : -1)).filter((i) => i > 0);
  if (!idx.length) return null;
  const i = idx[rnd(idx.length)]!;
  const c = s[i]!;
  switch (kind) {
    case 0:
      return s.slice(0, i) + s.slice(i + 1);
    case 1:
      return s.slice(0, i) + c + s.slice(i);
    case 2:
      return /[a-z]/.test(s[i + 1] ?? "") ? s.slice(0, i) + s[i + 1] + c + s.slice(i + 2) : null;
    case 3:
      return s.slice(0, i) + (VOWEL[c] ?? NEAR[c] ?? c) + s.slice(i + 1);
    default: {
      // two slips in a long name
      const once = slip(s, rnd(4));
      return once && s.replace(/\W/g, "").length >= 10 ? slip(once, rnd(4)) : null;
    }
  }
}
const SLIPS = ["dropped letter", "doubled letter", "swapped letters", "wrong letter", "two slips (10+ letters)"];

const SWAPS: [RegExp, string[]][] = [
  [/ed$/, ["ing", ""]],
  [/ing$/, ["ed", ""]],
  [/ion$/, ["ive"]],
  [/ive$/, ["ion"]],
];

for (const p of loadPrompts()) {
  const cp = compilePrompt(p);
  const wordOwners = new Map<string, Set<number>>();
  p.answers.forEach((a, i) => {
    for (const n of [a.name, ...(a.aliases ?? [])])
      for (const w of tokens(n)) (wordOwners.get(w) ?? wordOwners.set(w, new Set()).get(w)!).add(i);
  });
  p.answers.forEach((a, i) => {
    const t = tokens(a.name);
    const check = (kind: string, input: string) => {
      const b = bucket(kind);
      b.n++;
      const r = match(cp, input);
      if (r.kind === "match" && r.answer.i === i) b.ok++;
      else if (r.kind === "match") {
        b.wrong++;
        b.bad.push(`${p.id}: "${input}" → ${r.answer.name} (wanted ${a.name})`);
      } else b.miss.push(`${p.id}: "${input}" → ${r.kind} (wanted ${a.name})`);
    };
    if (t.length >= 2)
      for (const w of t)
        if (w.length >= 4 && !cp.coreWords.has(w) && wordOwners.get(w)?.size === 1)
          check(`lone word ${w.length >= 5 ? "5+" : "4"} letters`, w);
    const low = a.name.toLowerCase();
    if (low.replace(/[^a-z]/g, "").length >= 5 && !/\d/.test(low))
      SLIPS.forEach((label, kind) => {
        const v = slip(low, kind);
        if (v && v !== low) check(`typo: ${label}`, v);
      });
    const words = a.name.toLowerCase().split(/\s+/);
    words.forEach((w, j) => {
      for (const [re, subs] of SWAPS)
        if (re.test(w) && w.length >= 6)
          for (const s of subs) {
            const v = [...words];
            v[j] = w.replace(re, s);
            check("word ending swapped", v.join(" "));
          }
    });
  });
}
for (const [k, b] of Object.entries(B)) {
  console.log(
    `${k}: ${b.ok}/${b.n} score the intended answer (${((100 * b.ok) / b.n).toFixed(1)}%), ${b.wrong} a different one, ${b.n - b.ok - b.wrong} nothing`,
  );
  if (ex) {
    for (const m of b.miss.sort(() => Math.random() - 0.5).slice(0, ex)) console.log("   miss  " + m);
    for (const m of b.bad.sort(() => Math.random() - 0.5).slice(0, ex)) console.log("   wrong " + m);
  }
}
