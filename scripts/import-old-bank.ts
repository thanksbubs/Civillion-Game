/**
 * One-off: import the earlier single-school prototype's bank.js as SEED prompts.
 *   npx tsx scripts/import-old-bank.ts <path/to/bank.js> [--write]
 * Without --write it only prints the mapping. Seeds are re-reviewed (and usually rewritten) in content review.
 * Energy-systems prompts and school/region-specific prompts are dropped.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import type { Prompt, TopicFile, TopicId, Tier } from "../src/engine/types.ts";
import { TOPIC_FE_DEFAULT } from "../src/engine/fe.ts";
import { TOPICS_DIR } from "./lib/content.ts";
import { slugFor } from "./lib/ids.ts";

type Row = [string, string, ...string[]];

/** Old prompt index → new topic. Missing = dropped. */
const MAP: Record<number, TopicId> = {};
const put = (topic: TopicId, ...idx: number[]) => idx.forEach((i) => (MAP[i] = topic));
put("fluids-hydraulics", 0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21);
put(
  "geotechnical",
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  42,
  43,
  44,
  45,
  101,
);
put("materials", 46, 47, 55, 56, 59, 60, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150);
put(
  "structural-design",
  48,
  49,
  51,
  52,
  53,
  54,
  57,
  58,
  61,
  62,
  63,
  64,
  65,
  66,
  67,
  68,
  69,
  70,
  72,
  73,
  75,
  76,
  77,
  78,
  79,
  83,
  98,
);
put("codes-standards", 50, 71, 74, 100);
put("structural-analysis", 80, 93, 118, 119, 122, 123, 124, 125, 126);
put("mechanics-of-materials", 81, 115, 116, 117, 120, 121, 151);
put("environmental", 82, 90);
put("transportation", 84, 92);
put("industry-jobsite", 85, 99);
put("construction-management", 86, 87, 88, 95, 97);
put("surveying", 89);
put("hydrology-water-resources", 91, 102);
put("ethics-practice", 94);
put("statics-dynamics", 96, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138);
put("history-famous-structures", 103, 104, 105, 106, 107, 108, 109, 110, 111, 114);
// Dropped: 6 (12 answers), 112 (Boston-specific), 113 (7 answers), 152–166 (energy systems).

const [, , path, flag] = process.argv;
if (!path || !existsSync(path)) {
  console.error("usage: tsx scripts/import-old-bank.ts <bank.js> [--write]");
  process.exit(2);
}
const ctx: { window: { CIV_BANK?: Row[] } } = { window: {} };
vm.runInNewContext(readFileSync(path, "utf8"), ctx, { timeout: 2000 });
const rows = ctx.window.CIV_BANK ?? [];
const today = new Date().toISOString().slice(0, 10);
const out = new Map<TopicId, Prompt[]>();
let dropped = 0;
rows.forEach((row, i) => {
  const topic = MAP[i];
  if (!topic) {
    dropped++;
    return;
  }
  const answers = row.slice(2, 8).flatMap((cell, tier) =>
    (cell || "")
      .split(";")
      .map((chunk) =>
        chunk
          .split("|")
          .map((x) => x.trim())
          .filter(Boolean),
      )
      .filter((al) => al.length)
      .map(([name, ...aliases]) => ({ name: name!, tier: tier as Tier, ...(aliases.length ? { aliases } : {}) })),
  );
  const p: Prompt = {
    id: slugFor(topic, row[1]),
    topic,
    text: row[1],
    difficulty: "fe",
    fe: [...TOPIC_FE_DEFAULT[topic]],
    addedOn: today,
    answers,
  };
  (out.get(topic) ?? out.set(topic, []).get(topic)!).push(p);
});
for (const [topic, ps] of out) console.log(`${topic.padEnd(28)} ${ps.length}`);
console.log(`imported ${rows.length - dropped}, dropped ${dropped}`);
if (flag === "--write") {
  for (const [topic, prompts] of out) {
    const file: TopicFile = { topic, prompts };
    writeFileSync(join(TOPICS_DIR, `${topic}.json`), JSON.stringify(file, null, 2) + "\n");
  }
  console.log(`wrote ${out.size} files to content/topics/`);
}
