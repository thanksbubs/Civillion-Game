/**
 * Turns dist-demo/ into one self-contained file, dist-demo/civillion.html: script, styles, fonts, icon and every
 * topic bundle inline. It opens straight from disk (file:// blocks module scripts, fonts and fetches from other
 * files) and runs inside sandboxed hosts that serve a single page. Run by `npm run build:demo`.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = "dist-demo";
const read = (p: string) => readFileSync(join(dir, p));
let html = read("index.html").toString();

/** The single tag `re` matches: [whole tag, file path]. */
const one = (re: RegExp, what: string): [string, string] => {
  const all = [...html.matchAll(new RegExp(re.source, "g"))];
  const m = all[0];
  if (all.length !== 1 || !m?.[1]) throw new Error(`inline-demo: expected one ${what}, found ${all.length}`);
  return [m[0], m[1]];
};

// Styles, with fonts as data URIs.
const cssTag = one(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/, "stylesheet");
const css = read(cssTag[1])
  .toString()
  .replace(/url\(\.\.\/(fonts\/[^)]+\.woff2)\)/g, (_, f: string) => `url(data:font/woff2;base64,${read(f).toString("base64")})`);
if (/url\((?!["']?data:)/.test(css)) throw new Error("inline-demo: the stylesheet still points at a file");

// The one script (the demo build turns off code splitting).
const jsTag = one(/<script type="module"[^>]*src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/, "module script");
const extra = readdirSync(join(dir, "assets")).filter((f) => f.endsWith(".js") && `assets/${f}` !== jsTag[1]);
if (extra.length) throw new Error(`inline-demo: more than one script chunk (${extra.join(", ")})`);
const js = read(jsTag[1]).toString();

// Every topic bundle, read by loadTopic in src/app/lib/content.ts.
const content: Record<string, unknown> = {};
for (const f of readdirSync(join(dir, "content")).filter((f) => f.endsWith(".json")).sort()) {
  content[f.replace(/\.json$/, "")] = JSON.parse(read(join("content", f)).toString());
}

// Inline text must never close its own tag early.
const safe = (s: string) => s.replace(/<\/(script|style)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
const icon = `data:image/svg+xml;base64,${read("icons/icon.svg").toString("base64")}`;

html = html
  .replace(/\s*<link rel="preload"[^>]*>/g, "")
  .replace(/\s*<link rel="apple-touch-icon"[^>]*>/, "")
  .replace(/href="\.\/icons\/icon\.svg"/, `href="${icon}"`)
  .replace(cssTag[0], () => `<style>${safe(css)}</style>`)
  .replace(jsTag[0], () => "")
  .replace(
    "</body>",
    () =>
      `<script>window.__CIVILLION_CONTENT__=${safe(JSON.stringify(content))};</script>\n` +
      `<script type="module">${safe(js)}</script>\n</body>`,
  );
if (/(src|href)="\.\//.test(html)) throw new Error("inline-demo: the page still points at a file");

writeFileSync(join(dir, "civillion.html"), html);
console.log(`dist-demo/civillion.html: ${(html.length / 1024 / 1024).toFixed(2)} MB, ${Object.keys(content).length} topics`);
