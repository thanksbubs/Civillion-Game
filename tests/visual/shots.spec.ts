import { expect, test, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { answer, currentPrompt, next } from "../e2e/helpers.ts";

const OUT = join(import.meta.dirname, "../../screenshots", process.env.SHOTS_SET ?? "after");
mkdirSync(OUT, { recursive: true });

async function shot(page: Page, name: string, fullPage = false) {
  const suffix = test.info().project.name; // e.g. 390-dark
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, `${name}-${suffix}.png`), fullPage });
}

test("home, how to play, settings, 404", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero-title")).toBeVisible();
  await shot(page, "01-home-first-visit");
  await shot(page, "01b-home-first-visit-full", true);
  await page.goto("/how-to-play");
  await shot(page, "30-howto", true);
  await page.goto("/settings");
  await shot(page, "31-settings", true);
  await page.goto("/nowhere");
  await shot(page, "32-not-found");
});

test("play states and results", async ({ page }) => {
  await page.goto("/practice");
  await currentPrompt(page);
  await shot(page, "10-play-empty");
  await page.locator("#answer").fill("Counterf");
  await shot(page, "11-play-typing");
  await page.locator("#answer").fill("banana");
  await page.locator("#answer").press("Enter");
  await expect(page.locator("#feedback")).toHaveText(/Not on our list/);
  await shot(page, "12-play-wrong");
  await answer(page, 5);
  await shot(page, "14-play-correct-tier5");
  await next(page);
  await answer(page, 0);
  await shot(page, "15-play-correct-tier0");
  await next(page);
  for (let i = 2; i < 7; i++) {
    await answer(page, i % 6);
    await next(page);
  }
  await expect(page).toHaveURL(/\/results\//);
  await shot(page, "17-results-practice");
  await shot(page, "17b-results-practice-full", true);
  await page.goto("/stats");
  await shot(page, "21-stats-populated", true);
  await page.goto("/");
  await shot(page, "02-home-returning");
});

test("timer urgent and timeout", async ({ page }) => {
  await page.clock.install();
  await page.goto("/practice");
  await currentPrompt(page);
  await page.clock.fastForward(21_000);
  await shot(page, "13-play-urgent");
  await page.clock.fastForward(5_000);
  await expect(page.locator(".reveal")).toBeVisible();
  await shot(page, "16-play-timeout");
});

test("FE mode and party setup", async ({ page }) => {
  await page.goto("/fe");
  await currentPrompt(page);
  await shot(page, "41-fe-play");
  await page.goto("/party");
  await shot(page, "50-party-setup", true);
});
