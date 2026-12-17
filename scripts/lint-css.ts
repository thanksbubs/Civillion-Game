/**
 * Design-token lint. Every stylesheet except src/styles/tokens.css must use tokens, not raw values:
 * no colour literals, no px, no durations or easing curves, and font sizes, radii, shadows and
 * letter-spacing only from their scales. Components (.tsx) may not hard-code colours either.
 *
 * Usage: tsx scripts/lint-css.ts  (exits 1 on any finding). Also run as a unit test.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

export interface Finding {
  file: string;
  line: number;
  rule: string;
  text: string;
}

const TOKENS_FILE = "src/styles/tokens.css";
/** Files allowed to contain colour literals, with the reason. */
const TSX_COLOUR_ALLOW: Record<string, string> = {
  "src/app/routes/Account.tsx": "Google's sign-in mark must use Google's brand colours",
};

const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/;
const PX = /(?<![\w-])-?\d*\.?\d+px\b/;
const DURATION = /(?<![\w.-])\d*\.?\d+m?s\b/;
const BEZIER = /cubic-bezier\(|steps\(/;
const ALLOWED: Record<string, RegExp> = {
  "font-size": /^(var\(--fs-[\w-]+\)|inherit|\d*\.?\d+em|100%)$/,
  "border-radius": /^((var\(--r[123]\)|0|50%)\s*)+$/,
  "box-shadow": /^(none|var\(--e[12]\)|(inset\s+)?((0|var\(--[\w-]+\)|calc\([^)]*\))\s+){2,4}var\(--[\w-]+\)(,\s*)?)+$/,
  "letter-spacing": /^(0|normal|var\(--track-[\w-]+\))$/,
  "line-height": /^(var\(--lh-[\w-]+\)|\d*\.?\d+|1|normal)$/,
};

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

/** Strip comments but keep line numbers. */
function stripComments(src: string): string {
  return src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
}

export function lintCss(file: string, src: string): Finding[] {
  const found: Finding[] = [];
  const lines = stripComments(src).split("\n");
  lines.forEach((raw, i) => {
    const text = raw.trim();
    if (!text) return;
    const add = (rule: string) => found.push({ file, line: i + 1, rule, text });
    if (COLOUR.test(text)) add("colour literal: use a colour token");
    if (/^@media/.test(text) ? false : PX.test(text)) add("px value: use a space, size or line token");
    if (/^@media/.test(text) && PX.test(text)) add("px in media query: use em");
    if (DURATION.test(text) && !/^@keyframes|^\d+%|^(from|to)\b/.test(text)) add("duration literal: use --dur-*");
    if (BEZIER.test(text)) add("easing literal: use --ease-*");
    if (/(^|[\s(,:])-var\(/.test(text)) add("negated var() is invalid CSS: use calc(-1 * var(--x))");
    const decl = /^([a-z-]+):\s*(.*?);?$/.exec(text);
    if (decl && decl[1] && decl[2] !== undefined) {
      const prop = decl[1];
      const value = decl[2].replace(/\s*!important$/, "");
      const rule = ALLOWED[prop];
      if (rule && !rule.test(value)) add(`${prop} must come from its scale`);
    }
  });
  return found;
}

export function lintTsx(file: string, src: string): Finding[] {
  if (TSX_COLOUR_ALLOW[file]) return [];
  const found: Finding[] = [];
  src.split("\n").forEach((line, i) => {
    if (
      /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![\w-])/.test(line) &&
      /["'`]#[0-9a-fA-F]{3,8}["'`]|fill="#|stroke="#/.test(line)
    )
      found.push({ file, line: i + 1, rule: "colour literal in component: use var(--token)", text: line.trim() });
  });
  return found;
}

/** Every var(--x) used in src or index.html must be declared somewhere (a stylesheet or an inline style). */
export function lintUndefined(sources: { file: string; src: string }[]): Finding[] {
  const defined = new Set<string>();
  for (const { src } of sources)
    for (const m of src.matchAll(/["'\s{;(](--[\w-]+)["']?\s*:/g)) if (m[1]) defined.add(m[1]);
  const found: Finding[] = [];
  for (const { file, src } of sources)
    src.split("\n").forEach((line, i) => {
      for (const m of line.matchAll(/var\((--[\w-]+)/g))
        if (m[1] && !defined.has(m[1]))
          found.push({ file, line: i + 1, rule: `undefined token ${m[1]}`, text: line.trim() });
    });
  return found;
}

/** Tokens kept although nothing uses them yet, with the reason. */
const UNUSED_TOKEN_ALLOW: Record<string, string> = {
  "--e1": "the lower step of the two-step elevation scale",
};

/** Every custom property declared in tokens.css must be used somewhere (a var() in src or index.html). */
export function lintUnusedTokens(sources: { file: string; src: string }[]): Finding[] {
  const tokens = sources.find((x) => x.file === TOKENS_FILE);
  if (!tokens) return [];
  const used = new Set<string>();
  for (const { src } of sources) for (const m of src.matchAll(/var\((--[\w-]+)/g)) if (m[1]) used.add(m[1]);
  const found: Finding[] = [];
  const seen = new Set<string>();
  tokens.src.split("\n").forEach((line, i) => {
    const m = /^\s*(--[\w-]+)\s*:/.exec(line);
    const name = m?.[1];
    if (!name || seen.has(name)) return;
    seen.add(name);
    if (!used.has(name) && !UNUSED_TOKEN_ALLOW[name])
      found.push({ file: TOKENS_FILE, line: i + 1, rule: `unused token ${name}`, text: line.trim() });
  });
  return found;
}

export function lintAll(root = process.cwd()): Finding[] {
  const files = walk(join(root, "src"))
    .map((p) => relative(root, p).split("\\").join("/"))
    .filter((f) => !f.startsWith("src/generated/") && /\.(css|tsx?)$/.test(f));
  const found: Finding[] = [];
  const sources = [...files, "index.html"].map((file) => ({ file, src: readFileSync(join(root, file), "utf8") }));
  for (const { file: f, src } of sources) {
    if (f.endsWith(".css") && f !== TOKENS_FILE) found.push(...lintCss(f, src));
    if (f.endsWith(".tsx")) found.push(...lintTsx(f, src));
  }
  found.push(...lintUndefined(sources));
  found.push(...lintUnusedTokens(sources));
  return found;
}

const isMain = process.argv[1] && /lint-css\.ts$/.test(process.argv[1]);
if (isMain) {
  const found = lintAll();
  for (const f of found) console.log(`${f.file}:${f.line}  ${f.rule}\n    ${f.text}`);
  console.log(found.length ? `\n${found.length} token violation(s).` : "Token lint: clean.");
  process.exit(found.length ? 1 : 0);
}
