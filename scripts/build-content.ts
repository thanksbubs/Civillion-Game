/**
 * npm run content:build
 * - public/content/<topic>.json      full prompts per topic (lazy-loaded; precached for offline practice)
 * - src/generated/prompt-index.json  metadata only, no answers (daily schedule, pickers)
 * - src/generated/content-meta.json  fingerprint + counts
 * - supabase/functions/_shared/      engine + server core copies, full content for server-side daily scoring
 */
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, readTopicFiles, toMeta } from "./lib/content.ts";
import { validateFiles } from "./lib/validate.ts";
import { indexFingerprint } from "../src/engine/schedule.ts";
import type { Prompt } from "../src/engine/types.ts";

const { issues, prompts } = validateFiles(readTopicFiles());
const errors = issues.filter((i) => i.level === "error");
if (errors.length) {
  for (const i of errors.slice(0, 30)) console.error(`ERROR  ${i.where}: ${i.msg}`);
  console.error(`content:build aborted: ${errors.length} validation errors (run npm run content:validate)`);
  process.exit(1);
}

const pub = join(ROOT, "public/content");
const gen = join(ROOT, "src/generated");
const fnShared = join(ROOT, "supabase/functions/_shared");
rmSync(pub, { recursive: true, force: true });
mkdirSync(pub, { recursive: true });
mkdirSync(gen, { recursive: true });

const byTopic = new Map<string, Prompt[]>();
for (const p of prompts) (byTopic.get(p.topic) ?? byTopic.set(p.topic, []).get(p.topic)!).push(p);
for (const [topic, ps] of byTopic) writeFileSync(join(pub, `${topic}.json`), JSON.stringify({ topic, prompts: ps }));

const index = prompts.map(toMeta);
writeFileSync(join(gen, "prompt-index.json"), JSON.stringify(index));
// Home needs only counts; keeping the full index out of its import graph keeps the first load small.
writeFileSync(
  join(gen, "content-summary.json"),
  JSON.stringify({
    livePrompts: index.filter((p) => !p.retiredOn).length,
    topics: [...new Set(index.map((p) => p.topic))],
  }),
);
const fingerprint = indexFingerprint(index);
const meta = {
  fingerprint,
  prompts: prompts.length,
  answers: prompts.reduce((n, p) => n + p.answers.length, 0),
  topics: byTopic.size,
};
writeFileSync(join(gen, "content-meta.json"), JSON.stringify(meta, null, 2));

// Edge Functions get the same engine, the server core and the full bank (server-side daily scoring).
for (const dir of ["engine", "server"]) {
  const dst = join(fnShared, dir);
  rmSync(dst, { recursive: true, force: true });
  mkdirSync(dst, { recursive: true });
  for (const f of readdirSync(join(ROOT, "src", dir)))
    if (f.endsWith(".ts")) cpSync(join(ROOT, "src", dir, f), join(dst, f));
}
writeFileSync(join(fnShared, "content.json"), JSON.stringify({ fingerprint, prompts }));

console.log(
  `content:build: ${meta.prompts} prompts, ${meta.answers} answers, ${meta.topics} topic bundles (fingerprint ${fingerprint})`,
);
