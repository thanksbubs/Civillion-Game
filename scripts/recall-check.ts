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
