import { expect, test, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { answer, currentPrompt, next, partyAnswer, useTheme } from "../e2e/helpers.ts";

const OUT = join(import.meta.dirname, "../../screenshots", process.env.SHOTS_SET ?? "after");
mkdirSync(OUT, { recursive: true });

test.beforeEach(async ({ page }) => {
  await useTheme(page, test.info().project.name.endsWith("light") ? "light" : "dark");
});

async function shot(page: Page, name: string, fullPage = false) {
  const suffix = test.info().project.name; // e.g. 390-dark
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, `${name}-${suffix}.png`), fullPage });
}

test("home, how to play, settings, 404", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await shot(page, "01-home-first-visit");
  await shot(page, "01b-home-first-visit-full", true);
  await page.goto("/how-to-play");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await shot(page, "30-howto", true);
  await page.goto("/settings");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await shot(page, "31-settings", true);
  await page.goto("/leaderboards");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await shot(page, "40-leaderboards", true);
  await page.goto("/account");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await shot(page, "42-account", true);
  await page.goto("/nowhere");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await shot(page, "32-not-found");
});

test("play states and results", async ({ page }) => {
  await page.goto("/practice");
  await currentPrompt(page);
  await shot(page, "10-play-empty");
  await page.locator("#answer").fill("Counterf");
  await shot(page, "11-play-typing");
  const vp = page.viewportSize();
  if (vp && vp.width < 600) {
    // what is left above an open on-screen keyboard
    await page.setViewportSize({ width: vp.width, height: 470 });
    await shot(page, "11k-play-keyboard");
    await page.setViewportSize(vp);
  }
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
  await expect(page.getByLabel("Share preview")).toBeVisible();
  await shot(page, "17-results-practice");
  await shot(page, "17b-results-practice-full", true);
  await page.goto("/stats");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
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
  await expect(page.getByTestId("reveal")).toBeVisible();
  await shot(page, "16-play-timeout");
});

test("FE mode and party setup", async ({ page }) => {
  await page.goto("/fe");
  await currentPrompt(page);
  await shot(page, "41-fe-play");
  await page.goto("/party");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await shot(page, "50-party-setup", true);
});

test("component kit", async ({ page }) => {
  await page.goto("/kit");
  await expect(page.getByRole("heading", { name: "Component kit" })).toBeVisible();
  await shot(page, "60-kit", true);
  // keyboard focus on the primary button and an input
  await page.getByRole("button", { name: "Play Daily #3" }).focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await shot(page, "61-kit-focus");
  await page.getByRole("button", { name: "Open a sheet" }).click();
  await expect(page.getByRole("dialog", { name: "This should count" })).toBeVisible();
  await shot(page, "62-kit-sheet");
});


test("same-screen party", async ({ page }) => {
  await page.clock.install();
  await page.goto("/party");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("radiogroup", { name: "Hard hats each" }).getByRole("radio", { name: "1" }).click();
  await page.getByLabel("Player 1 name").fill("Ada");
  await page.getByLabel("Player 2 name").fill("Bea");
  await page.getByRole("button", { name: "Add player" }).click();
  await page.getByLabel("Player 3 name").fill("Cy");
  await page.getByRole("button", { name: "Start the party" }).click();
  await expect(page.getByTestId("turn-banner")).toHaveText("Ada’s turn");
  await partyAnswer(page);
  await page.locator("#party-answer").fill("zzzqqq");
  await page.locator("#party-answer").press("Enter");
  await shot(page, "51-party-turn");
  await page.clock.fastForward(26_000);
  await expect(page.getByTestId("left-rare")).toBeVisible();
  await shot(page, "52-party-lost-life", true);
  await page.clock.fastForward(7_500);
  await page.clock.fastForward(26_000);
  await expect(page.getByRole("button", { name: "Rematch" })).toBeVisible();
  await shot(page, "53-party-game-over", true);
});

test.describe("motion frames", () => {
  test.use({ reducedMotion: "no-preference" });
  test("building and topping out", async ({ page }) => {
    await page.goto("/practice");
    await currentPrompt(page);
    await answer(page, 5);
    await page.waitForTimeout(300);
    await shot(page, "13b-play-building");
    for (let i = 0; i < 6; i++) {
      await next(page);
      await answer(page, 3);
    }
    await next(page);
    await expect(page.getByLabel("Share preview")).toBeVisible();
    await page.waitForTimeout(400);
    await shot(page, "18-results-topping-out");
    await page.waitForTimeout(2000);
    await shot(page, "18b-results-topped-out");
  });
});
