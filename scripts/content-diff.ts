/**
 * npm run content:diff -- [git-ref] [--topic <topic>]
 * Compares the answer bank on disk with a git ref (default HEAD), by meaning rather than by line:
 * - fails if a prompt's schedule fields (id, topic, text, difficulty, fe, addedOn) changed or a prompt vanished,
 *   or if an existing answer was removed, renamed or retiered, or lost an alias;
 * - lists every added prompt, answer and alias, so a reviewer sees exactly what is new.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Prompt, TopicFile } from "../src/engine/types.ts";
import { ROOT, TOPICS_DIR } from "./lib/content.ts";

const args = process.argv.slice(2);
const ti = args.indexOf("--topic");
const only = ti >= 0 ? args[ti + 1] : undefined;
const ref = args.find((a, i) => !a.startsWith("--") && i !== ti + 1) ?? "HEAD";

const SCHEDULE_FIELDS = ["topic", "text", "difficulty", "fe", "addedOn"] as const;
const problems: string[] = [];
const added: string[] = [];
let newAnswers = 0;
let newAliases = 0;

for (const f of readdirSync(TOPICS_DIR).filter((x) => x.endsWith(".json"))) {
  const topic = f.replace(/\.json$/, "");
  if (only && topic !== only) continue;
  const now = JSON.parse(readFileSync(join(TOPICS_DIR, f), "utf8")) as TopicFile;
  let before: TopicFile;
  try {
    before = JSON.parse(
      execFileSync("git", ["show", `${ref}:content/topics/${f}`], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 }),
    ) as TopicFile;
  } catch {
    added.push(`${topic}: new topic file`);
    continue;
  }
  const nowById = new Map(now.prompts.map((p) => [p.id, p]));
  for (const old of before.prompts) {
    const p = nowById.get(old.id);
    if (!p) {
      problems.push(`${old.id}: prompt removed (retire it with retiredOn instead)`);
      continue;
    }
    for (const k of SCHEDULE_FIELDS)
      if (JSON.stringify(old[k]) !== JSON.stringify(p[k])) problems.push(`${old.id}: ${k} changed`);
    const byName = new Map(p.answers.map((a) => [a.name, a]));
    for (const oa of old.answers) {
      const a = byName.get(oa.name);
      if (!a) {
        problems.push(`${old.id}: answer "${oa.name}" removed or renamed`);
        continue;
      }
      if (a.tier !== oa.tier) problems.push(`${old.id}: "${oa.name}" retiered ${oa.tier} → ${a.tier}`);
      const lost = (oa.aliases ?? []).filter((x) => !(a.aliases ?? []).includes(x));
      if (lost.length) problems.push(`${old.id}: "${oa.name}" lost alias(es) ${lost.map((x) => `"${x}"`).join(", ")}`);
      const gained = (a.aliases ?? []).filter((x) => !(oa.aliases ?? []).includes(x));
      if (gained.length) {
        newAliases += gained.length;
        added.push(`${old.id}: "${a.name}" + alias ${gained.map((x) => `"${x}"`).join(", ")}`);
      }
    }
    const oldNames = new Set(old.answers.map((a) => a.name));
    for (const a of p.answers.filter((x) => !oldNames.has(x.name))) {
      newAnswers++;
      added.push(
        `${old.id}: + answer "${a.name}" [T${a.tier}]${a.aliases?.length ? ` aliases ${a.aliases.map((x) => `"${x}"`).join(", ")}` : ""}${a.note ? ` — ${a.note}` : ""}`,
      );
    }
  }
  const oldIds = new Set(before.prompts.map((p: Prompt) => p.id));
  for (const p of now.prompts.filter((x) => !oldIds.has(x.id))) added.push(`${p.id}: new prompt (${p.answers.length} answers)`);
}

for (const a of added) console.log(a);
console.log(`\n${newAnswers} answers and ${newAliases} aliases added since ${ref}.`);
if (problems.length) {
  console.log(`\n${problems.length} change(s) to existing content:`);
  for (const p of problems) console.log(`  ✗ ${p}`);
  process.exit(1);
}
console.log("No existing prompt, answer, tier or alias changed.");
