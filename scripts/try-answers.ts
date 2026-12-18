/**
 * npm run content:try -- <prompt-id> "input one" "input two" …
 * Runs each input through the real matcher against one prompt and prints what it would score.
 * Use it while filling answer gaps: type what players would type and see which ones miss.
 *
 *   --file <path>   read inputs from a file, one per line ("#" lines ignored)
 *   --misses        print only inputs that would not score (none / vague)
 */
import { readFileSync } from "node:fs";
import { compilePrompt, match } from "../src/engine/match.ts";
import { TIERS } from "../src/engine/scoring.ts";
import { readDrafts } from "./drafts.ts";
import { loadPrompts } from "./lib/content.ts";

const args = process.argv.slice(2);
const misses = args.includes("--misses");
const fi = args.indexOf("--file");
const fileInputs =
  fi >= 0
    ? readFileSync(args[fi + 1]!, "utf8")
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith("#"))
    : [];
const rest = args.filter((a, i) => a !== "--misses" && (fi < 0 || (i !== fi && i !== fi + 1)));
const [id, ...inputs] = rest;
if (!id) {
  console.error('usage: npm run content:try -- <prompt-id> "input" … [--file inputs.txt] [--misses]');
  process.exit(2);
}
const p = [...loadPrompts(), ...readDrafts().flatMap((d) => d.prompts)].find((x) => x.id === id);
if (!p) {
  console.error(`no prompt with id ${id}`);
  process.exit(2);
}
const cp = compilePrompt(p);
console.log(`${p.id}: ${p.text}  (${p.answers.length} answers)`);
let missed = 0;
for (const input of [...inputs, ...fileInputs]) {
  const r = match(cp, input);
  const ok = r.kind === "match";
  if (!ok) missed++;
  if (misses && ok) continue;
  const what = ok ? `${r.answer.name} [T${r.answer.tier} ${TIERS[r.answer.tier]!.name}] via ${r.via}` : r.kind.toUpperCase();
  console.log(`  ${ok ? "✓" : "✗"} ${input.padEnd(34)} → ${what}`);
}
console.log(`${missed} of ${inputs.length + fileInputs.length} would not score.`);
