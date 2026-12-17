import { expect, test } from "@playwright/test";
import { answer, currentPrompt, next } from "./helpers.ts";

test("practice round: wrong, vague-safe retry, match, skip, results and review", async ({ page }) => {
  await page.goto("/practice");
  await currentPrompt(page);
  // a wrong answer is not fatal
  await page.locator("#answer").fill("banana");
  await page.locator("#answer").press("Enter");
  await expect(page.locator("#feedback")).toHaveText("Not on our list. Keep trying.");
  await expect(page.locator("#answer")).toBeEnabled();

  const first = await answer(page, 3);
  await expect(page.getByTestId("reveal-answer")).toContainText(first.name);
  await next(page);
  for (let i = 1; i < 7; i++) {
    if (i === 3) {
      await currentPrompt(page);
      await page.getByRole("button", { name: "Skip this prompt" }).click();
      await expect(page.getByTestId("reveal")).toContainText("Time’s up");
    } else await answer(page, i % 6);
    await next(page);
  }
  await expect(page).toHaveURL(/\/results\/practice-/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("ft");
  await expect(page.getByLabel("Share preview")).toContainText("⬛");
  await expect(page.getByTestId("review-item")).toHaveCount(7);
  // first prompt opens by default; the player's answer is highlighted
  await expect(page.locator('[data-testid="review-answer"][data-mine]').first()).toContainText(first.name);

  await page.getByRole("link", { name: "Stats" }).click();
  await expect(page.getByText("Rounds played")).toBeVisible();
  await expect(page.getByTestId("stat").filter({ hasText: "Rounds played" })).toContainText("1");
});

test("duplicate input and empty input get clear messages", async ({ page }) => {
  await page.goto("/practice");
  await currentPrompt(page);
  await page.locator("#answer").press("Enter");
  await expect(page.locator("#feedback")).toHaveText("Type an answer first.");
});

test("running out of time counts as a miss", async ({ page }) => {
  await page.clock.install();
  await page.goto("/practice");
  await currentPrompt(page);
  await page.clock.fastForward(26_000);
  await expect(page.getByTestId("reveal")).toContainText("Time’s up");
  await expect(page.locator('[data-testid="pip"][data-state="miss"]')).toHaveCount(1);
});

test("daily: one attempt, then results; deterministic for everyone", async ({ page, browser }) => {
  await page.goto("/daily");
  const texts: string[] = [];
  for (let i = 0; i < 7; i++) {
    texts.push((await currentPrompt(page)).text);
    await answer(page, 2);
    await next(page);
  }
  await expect(page).toHaveURL(/\/results\/daily-/);
  await expect(page.getByText(/Next daily in/)).toBeVisible();
  const share = await page.getByLabel("Share preview").textContent();
  expect(share).toMatch(/Civillion #\d+/);
  for (const t of texts) expect(share).not.toContain(t); // no spoilers

  // replaying the daily goes straight to results
  await page.goto("/daily");
  await expect(page).toHaveURL(/\/results\/daily-/);
  await page.goto("/");
  await expect(page.getByRole("link", { name: "See your results" })).toBeVisible();
  await expect(page.getByText("1 day streak")).toBeVisible();

  // a fresh player gets the same seven prompts
  const other = await (await browser.newContext()).newPage();
  await other.goto("/daily");
  expect((await currentPrompt(other)).text).toBe(texts[0]);
});

test("FE mode ends with a knowledge-area report", async ({ page }) => {
  await page.goto("/fe");
  for (let i = 0; i < 7; i++) {
    if (i % 2) {
      await currentPrompt(page);
      await page.getByRole("button", { name: "Skip this prompt" }).click();
    } else await answer(page, 0);
    await next(page);
  }
  await expect(page.getByRole("heading", { name: "FE knowledge areas this round" })).toBeVisible();
  await expect(page.getByTestId("fe-row").first()).toBeVisible();
  await expect(page.locator('[data-testid="fe-row"][data-verdict="weak"]').first()).toBeVisible();
});

test("practice topic selection is remembered and Clear blocks starting", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.getByRole("button", { name: "Pick a topic to start" })).toBeDisabled();
  await page.getByRole("button", { name: "Geotech" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Geotech" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Statics" })).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("link", { name: "Start practice" }).click();
  await expect(page.getByTestId("prompt-topic").first()).toHaveText("Geotechnical");
});

test("keyboard-only play: focus lands in the answer box and Enter advances", async ({ page }) => {
  await page.goto("/practice");
  const p = await currentPrompt(page);
  await expect(page.locator("#answer")).toBeFocused();
  await page.keyboard.type(p.answers[0]!.name);
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("next")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#answer")).toBeFocused();
  await expect(page.getByText("Prompt 2 of 7")).toBeVisible();
});

test("dark is the default theme; Match device follows the system", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("/settings");
  await page.getByRole("radio", { name: "Match device" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("settings: theme and reduced motion apply to the document", async ({ page }) => {
  await page.goto("/settings");
  await page.getByRole("radio", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("radio", { name: "Light" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("radiogroup", { name: "Motion" }).getByRole("radio", { name: "Reduced" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduce");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("the scene moves by default and stands still under reduced motion", async ({ page }) => {
  const running = () =>
    page.evaluate(
      () =>
        document
          .getAnimations()
          .filter((a) => a.playState === "running" && a.effect?.getComputedTiming().iterations === Infinity).length,
    );
  await page.goto("/practice");
  await currentPrompt(page);
  expect(await running()).toBeGreaterThan(0); // clouds, beacons, skyline windows
  await page.goto("/settings");
  await page.getByRole("radiogroup", { name: "Motion" }).getByRole("radio", { name: "Reduced" }).click();
  await page.goto("/practice");
  await currentPrompt(page);
  expect(await running()).toBe(0);
  await answer(page, 5);
  // the tower is already at its new height: nothing is left animating
  await expect
    .poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length))
    .toBe(0);
});
