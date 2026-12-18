/**
 * New prompts are drafted in content/drafts/<topic>.json ({ "topic", "prompts": [...] }, the topic-file format),
 * so drafting never collides with edits to the live bank.
 *
 *   npm run content:drafts -- check [--topic t]   validate drafts as if merged (errors, warnings, near-duplicates
 *                                                 against the whole bank, common-word sweep, tier spread)
 *   npm run content:drafts -- merge [--topic t]   append the drafts to content/topics/<topic>.json and delete them
 *
 * `npm run content:try -- <draft-prompt-id> …` also finds draft prompts.
 */
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { dateKey } from "../src/engine/dates.ts";
import type { Prompt, TopicFile } from "../src/engine/types.ts";
import { ROOT, TOPICS_DIR, readTopicFiles } from "./lib/content.ts";
import { allowKey, runSweep } from "./lib/sweep.ts";
import { validateFiles } from "./lib/validate.ts";

export const DRAFTS_DIR = join(ROOT, "content/drafts");

export function readDrafts(only?: string): TopicFile[] {
  if (!existsSync(DRAFTS_DIR)) return [];
  return readdirSync(DRAFTS_DIR)
    .filter((f) => f.endsWith(".json") && (!only || f === `${only}.json`))
    .sort()
    .map((f) => JSON.parse(readFileSync(join(DRAFTS_DIR, f), "utf8")) as TopicFile);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd = "check"] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const ti = process.argv.indexOf("--topic");
  const only = ti > 0 ? process.argv[ti + 1] : undefined;
  const drafts = readDrafts(only);
  if (!drafts.length) {
    console.log("No drafts.");
    process.exit(0);
  }
  const files = readTopicFiles();
  const draftIds = new Set<string>();
  for (const d of drafts) {
    const f = files.find((x) => x.file.endsWith(`/${d.topic}.json`));
    if (!f) throw new Error(`no topic file for ${d.topic}`);
    const t = f.raw as TopicFile;
    for (const p of d.prompts) draftIds.add(p.id);
    f.raw = { ...t, prompts: [...t.prompts, ...d.prompts] };
  }
  const result = validateFiles(files);
  const mine = result.issues.filter(
    (i) =>
      [...draftIds].some((id) => i.where === id || i.msg.includes(id)) ||
      i.where.includes("drafts") ||
      // A schema error is filed under the topic file's name and drops the whole file; never hide it.
      drafts.some((d) => i.where.endsWith(`${d.topic}.json`)),
  );
  const tomorrow = dateKey(Date.now() + 864e5);
  const late: string[] = [];
  for (const d of drafts) for (const p of d.prompts) if (p.addedOn < tomorrow) late.push(`${p.id}: addedOn ${p.addedOn} < ${tomorrow}`);
  const draftPrompts = result.prompts.filter((p) => draftIds.has(p.id));
  const allow = JSON.parse(readFileSync(join(ROOT, "content/sweep-allow.json"), "utf8")) as Record<string, string>;
  const flagged = runSweep(draftPrompts).filter((h) => !h.exactName && !allow[allowKey(h)]);

  for (const p of draftPrompts as Prompt[]) {
    const c = [0, 0, 0, 0, 0, 0];
    for (const a of p.answers) c[a.tier]!++;
    console.log(`${p.id.padEnd(44)} ${String(p.answers.length).padStart(3)} answers  tiers ${c.join("/")}  ${p.difficulty}  "${p.text}"`);
  }
  for (const i of mine) console.log(`${i.level === "error" ? "ERROR" : "warn "}  ${i.where}: ${i.msg}`);
  for (const l of late) console.log(`ERROR  ${l}`);
  for (const h of flagged) console.log(`SWEEP  ${h.word} → ${h.answer} [T${h.tier}] via ${h.via} (${h.promptId})`);
  const unloaded = draftIds.size - draftPrompts.length;
  if (unloaded) console.log(`ERROR  ${unloaded} draft prompt(s) failed to load (schema errors above)`);
  const errors = mine.filter((i) => i.level === "error").length + late.length + flagged.length + (unloaded ? 1 : 0);
  console.log(`\n${draftPrompts.length} draft prompts, ${draftPrompts.reduce((n, p) => n + p.answers.length, 0)} answers — ${errors} errors`);
  if (errors) process.exit(1);

  if (cmd === "merge") {
    for (const d of drafts) {
      const path = join(TOPICS_DIR, `${d.topic}.json`);
      const t = JSON.parse(readFileSync(path, "utf8")) as TopicFile;
      t.prompts.push(...d.prompts);
      writeFileSync(path, JSON.stringify(t, null, 2) + "\n");
      rmSync(join(DRAFTS_DIR, `${d.topic}.json`));
      console.log(`merged ${d.prompts.length} prompts into ${d.topic}`);
    }
  }
}
