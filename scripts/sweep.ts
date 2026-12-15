/** npm run content:sweep — print every common-word match across all prompts. */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, loadPrompts } from "./lib/content.ts";
import { allowKey, runSweep, COMMON_WORDS } from "./lib/sweep.ts";

const allowFile = join(ROOT, "content/sweep-allow.json");
const allow: Record<string, string> = existsSync(allowFile) ? JSON.parse(readFileSync(allowFile, "utf8")) : {};
const ti = process.argv.indexOf("--topic");
const only = ti > 0 ? process.argv[ti + 1] : undefined;
const prompts = loadPrompts().filter((p) => !only || p.topic === only);
const hits = runSweep(prompts);
const legit = hits.filter((h) => h.exactName);
const flagged = hits.filter((h) => !h.exactName && !allow[allowKey(h)]);
const allowed = hits.filter((h) => !h.exactName && allow[allowKey(h)]);
console.log(`Sweep: ${COMMON_WORDS.length} words × ${prompts.length} prompts`);
console.log(`\nExact answer names (legitimate): ${legit.length}`);
for (const h of legit) console.log(`  ${h.word.padEnd(14)} → ${h.answer} [T${h.tier}]  (${h.promptId})`);
console.log(`\nAllow-listed: ${allowed.length}`);
for (const h of allowed)
  console.log(
    `  ${h.word.padEnd(14)} → ${h.answer} [T${h.tier}] via ${h.via}  (${h.promptId}) — ${allow[allowKey(h)]}`,
  );
console.log(`\nFLAGGED (must be fixed or allow-listed): ${flagged.length}`);
for (const h of flagged) console.log(`  ${h.word.padEnd(14)} → ${h.answer} [T${h.tier}] via ${h.via}  (${h.promptId})`);
process.exit(flagged.length ? 1 : 0);
