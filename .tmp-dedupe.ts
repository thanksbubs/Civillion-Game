import { readFileSync, writeFileSync } from "node:fs";
import { keyInfo } from "./src/engine/normalize.ts";
const f = process.argv[2]!;
const d = JSON.parse(readFileSync(f, "utf8"));
for (const p of d.prompts) for (const a of p.answers) {
  if (!a.aliases) continue;
  const seen = new Set([keyInfo(a.name).full]);
  a.aliases = a.aliases.filter((x: string) => { const k = keyInfo(x).full; if (seen.has(k)) return false; seen.add(k); return true; });
  if (!a.aliases.length) delete a.aliases;
}
// reorder keys: name, tier, aliases, note
for (const p of d.prompts) p.answers = p.answers.map((a: any) => { const o: any = { name: a.name, tier: a.tier }; if (a.aliases) o.aliases = a.aliases; if (a.note) o.note = a.note; return o; });
writeFileSync(f, JSON.stringify(d, null, 2) + "\n");
