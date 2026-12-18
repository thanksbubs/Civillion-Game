import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Logo } from "../../src/app/components/Icon.tsx";

// index.html carries a static copy of the header so the first paint doesn't wait for JS.
// It must stay identical to what React renders, or the swap would flicker.
const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const squash = (s: string) => s.replace(/\s+/g, "").replace(/\/>/g, ">").replace(/<\/(rect|path)>/g, "");

describe("static app shell", () => {
  it("logo matches the Logo component", () => {
    const svg = html.match(/<svg[\s\S]*?<\/svg>/)?.[0] ?? "";
    expect(squash(svg)).toBe(squash(renderToStaticMarkup(createElement(Logo))));
  });
  it("uses the same header classes and wordmark", () => {
    for (const s of ['class="site-header"', 'class="brand"', 'aria-label="Civillion home"', '<span class="brand-word">Civil<b>lion</b></span>', 'class="route-loading"']) {
      expect(html).toContain(s);
    }
  });
  it("paints the play stage on the same routes App treats as play", () => {
    const app = readFileSync(new URL("../../src/app/App.tsx", import.meta.url), "utf8");
    const re = (src: string, pre: string) => src.match(new RegExp(pre + "(/\\^.*?\\$/)"))?.[1];
    expect(re(html, "if \\(")).toBeTruthy();
    expect(re(html, "if \\(")).toBe(re(app, "const playing = "));
  });
  it("sets the theme from the persisted settings key", () => {
    expect(html).toContain('localStorage.getItem("civillion:settings")');
  });
});
