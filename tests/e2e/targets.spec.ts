import { expect, test, type Page } from "@playwright/test";
import { answer, currentPrompt } from "./helpers.ts";

/**
 * Every visible, enabled control must receive a tap at its centre. Scenes and overlays are drawn full-bleed behind
 * the content; if one ends up on top it swallows clicks even though everything looks right (the Home scene once
 * covered "Play Daily").
 */
async function expectAllTappable(page: Page) {
  const blocked = await page.evaluate(() => {
    const out: string[] = [];
    const els = document.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled]), input:not([disabled]), select, textarea, [role=tab]",
    );
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.pointerEvents === "none" || el.closest("[inert],[aria-hidden=true]"))
        continue;
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
      const hit = document.elementFromPoint(x, y);
      // Scrolled under the sticky header or the tab bar: that's not a blocked control.
      let pinned = false;
      for (let n: Element | null = hit; n; n = n.parentElement)
        if (/sticky|fixed/.test(getComputedStyle(n).position) && !n.contains(el)) pinned = true;
      if (hit && !pinned && !el.contains(hit) && !hit.contains(el))
        out.push(
          `${el.tagName} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30)}" is under ${hit.tagName}.${hit.className}`,
        );
    }
    return out;
  });
  expect(blocked).toEqual([]);
}

async function checkWholePage(page: Page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = page.viewportSize()!.height;
  for (let y = 0; y < h; y += Math.floor(vh * 0.8)) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await expectAllTappable(page);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}

test("every control on Home is tappable, and Play Daily starts the daily", async ({ page }) => {
  await page.goto("/");
  await checkWholePage(page);
  await page.getByRole("link", { name: /Play Daily #\d+/ }).click();
  await expect(page).toHaveURL(/\/daily$/);
  await currentPrompt(page);
});

test("Start practice and Start FE round start a round", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Start practice" }).click();
  await expect(page).toHaveURL(/\/practice$/);
  await currentPrompt(page);
  await expectAllTappable(page);
  await answer(page);
  await expectAllTappable(page);
  await page.goto("/");
  await page.getByRole("link", { name: "Start FE round" }).click();
  await expect(page).toHaveURL(/\/fe$/);
  await currentPrompt(page);
});

for (const path of ["/party", "/settings", "/stats", "/leaderboards", "/account", "/how-to-play"])
  test(`every control on ${path} is tappable`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await checkWholePage(page);
  });
