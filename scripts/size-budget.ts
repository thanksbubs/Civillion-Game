/**
 * Bundle-size budget, run after `vite build` (`npm run size`).
 * Initial load = everything dist/index.html references (entry script, modulepreloads, CSS).
 * Every other chunk loads on demand and gets a per-chunk cap.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const DIST = "dist";
const BUDGET = {
  initialJs: 130 * 1024, // gzip; react-dom + react-router + home ≈ 110 KB today
  initialCss: 15 * 1024,
  lazyChunk: 70 * 1024, // the largest on-demand chunk is supabase-js (~56 KB)
};

const gz = (file: string) => gzipSync(readFileSync(join(DIST, file))).length;
const kb = (n: number) => `${(n / 1024).toFixed(1)} KB`;

const html = readFileSync(join(DIST, "index.html"), "utf8");
const refs = [...html.matchAll(/(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/g)].flatMap((m) => (m[1] ? [m[1]] : []));
const initialJs = refs.filter((f) => f.endsWith(".js"));
const initialCss = refs.filter((f) => f.endsWith(".css"));
const jsTotal = initialJs.reduce((s, f) => s + gz(f), 0);
const cssTotal = initialCss.reduce((s, f) => s + gz(f), 0);

const failures: string[] = [];
if (initialJs.length === 0) failures.push("no entry script found in dist/index.html (did the build run?)");
if (jsTotal > BUDGET.initialJs) failures.push(`initial JS ${kb(jsTotal)} > ${kb(BUDGET.initialJs)}`);
if (cssTotal > BUDGET.initialCss) failures.push(`initial CSS ${kb(cssTotal)} > ${kb(BUDGET.initialCss)}`);

const lazy = readdirSync(join(DIST, "assets"))
  .filter((f) => f.endsWith(".js") && !initialJs.includes(`assets/${f}`))
  .map((f) => [f, gz(`assets/${f}`)] as const)
  .sort((a, b) => b[1] - a[1]);
for (const [f, n] of lazy) if (n > BUDGET.lazyChunk) failures.push(`lazy chunk ${f} ${kb(n)} > ${kb(BUDGET.lazyChunk)}`);

console.log(`initial JS  ${kb(jsTotal).padStart(9)} / ${kb(BUDGET.initialJs)}  (${initialJs.join(", ")})`);
console.log(`initial CSS ${kb(cssTotal).padStart(9)} / ${kb(BUDGET.initialCss)}`);
console.log(`largest lazy chunks: ${lazy.slice(0, 4).map(([f, n]) => `${f} ${kb(n)}`).join(", ")}`);
if (failures.length) {
  console.error(`\nSize budget exceeded:\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log("size budget OK");
