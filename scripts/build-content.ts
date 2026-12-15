// Phase 0 stub: replaced in Phase 1 by the real content build.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/prompt-index.json", "[]\n");
console.log("content: 0 prompts (stub)");
