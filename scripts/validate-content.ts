/** npm run content:validate — fails (exit 1) on any error. Warnings are listed but do not fail. */
import { readTopicFiles } from "./lib/content.ts";
import { validateFiles } from "./lib/validate.ts";

const files = readTopicFiles();
const { issues, prompts } = validateFiles(files);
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
