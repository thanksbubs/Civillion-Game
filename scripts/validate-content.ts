/** npm run content:validate — fails (exit 1) on any error. Warnings are listed but do not fail. */
import { readTopicFiles } from "./lib/content.ts";
import { validateFiles } from "./lib/validate.ts";

// --topic <id> limits the report to one topic file (near-duplicate checks still compare against all topics).
const ti = process.argv.indexOf("--topic");
const only = ti > 0 ? process.argv[ti + 1] : undefined;
const files = readTopicFiles();
const result = validateFiles(files);
const inTopic = (where: string) => !only || where.startsWith(`${only}.json`) || result.prompts.some((p) => p.id === where && p.topic === only);
const issues = result.issues.filter((i) => inTopic(i.where));
const prompts = result.prompts.filter((p) => !only || p.topic === only);
const errors = issues.filter((i) => i.level === "error");
const warnings = issues.filter((i) => i.level === "warning");
const verbose = process.argv.includes("--verbose");
for (const i of errors) console.error(`ERROR  ${i.where}: ${i.msg}`);
if (verbose) for (const i of warnings) console.warn(`warn   ${i.where}: ${i.msg}`);
const answers = prompts.reduce((n, p) => n + p.answers.length, 0);
console.log(
  `content: ${files.length} topic files, ${prompts.length} prompts, ${answers} answers` +
    (prompts.length ? ` (avg ${(answers / prompts.length).toFixed(1)})` : "") +
    ` — ${errors.length} errors, ${warnings.length} warnings${warnings.length && !verbose ? " (--verbose to list)" : ""}`,
);
process.exit(errors.length ? 1 : 0);
