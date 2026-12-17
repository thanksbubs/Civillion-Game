import { expect, test } from "@playwright/test";
import { answer, audit, currentPrompt, next, partyPrompt, useTheme } from "./helpers.ts";

for (const theme of ["light", "dark"] as const) {
  test(`axe: home, play, results, stats (${theme})`, async ({ page }) => {
    await useTheme(page, theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await audit(page);
    await page.goto("/practice");
    // audit the reveal panel for each of the high tiers (their colours are the risky ones)
    for (let i = 0; i < 7; i++) {
      await answer(page, [5, 4, 3, 2, 1, 0, 5][i]);
      if (i < 3) await audit(page);
      await next(page);
    }
    await expect(page).toHaveURL(/results/);
    await audit(page);
    for (const path of ["/stats", "/how-to-play", "/settings"]) {
      await page.goto(path);
      await audit(page);
    }
  });
}

for (const theme of ["light", "dark"] as const) {
  test(`axe: daily, FE mode + weak areas, party, 404 (${theme})`, async ({ page }) => {
    await useTheme(page, theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/daily");
    await currentPrompt(page);
    await audit(page);
    await page.goto("/fe");
    for (let i = 0; i < 7; i++) {
      await answer(page, i % 6);
      await next(page);
    }
    await expect(page).toHaveURL(/results/);
    await audit(page);
    await page.goto("/party");
    await audit(page);
    await page.getByRole("button", { name: "Start the party" }).click();
    await expect(page.locator("#party-answer")).toBeFocused();
    await audit(page);
    await page.goto("/kit");
    await expect(page.getByRole("heading", { name: "Component kit" })).toBeVisible();
    await audit(page);
    await page.getByRole("button", { name: "Open a sheet" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await audit(page);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.getByRole("button", { name: "Open a sheet" })).toBeFocused();
    await page.goto("/no-such-page");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await audit(page);
  });
}

for (const theme of ["light", "dark"] as const) {
  test(`axe: wrong-answer feedback, returning home, leaderboards, account, party interstitial and game over (${theme})`, async ({
    page,
  }) => {
    await page.clock.install();
    await useTheme(page, theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/practice");
    await currentPrompt(page);
    await page.locator("#answer").fill("banana");
    await page.locator("#answer").press("Enter");
    await expect(page.locator("#feedback")).toHaveText(/Not on our list/);
    await audit(page);
    for (let i = 0; i < 7; i++) {
      await answer(page, i % 6);
      await next(page);
    }
    await expect(page).toHaveURL(/results/);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await audit(page);
    for (const path of ["/leaderboards", "/account"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await audit(page);
    }
    await page.goto("/party");
    await page.getByRole("radiogroup", { name: "Hard hats each" }).getByRole("radio", { name: "1" }).click();
    await page.getByRole("button", { name: "Start the party" }).click();
    await partyPrompt(page);
    await page.clock.fastForward(26_000);
    await expect(page.getByTestId("left-rare")).toBeVisible();
    await audit(page);
    await page.clock.fastForward(7_500);
    await page.clock.fastForward(26_000);
    await expect(page.getByRole("button", { name: "Rematch" })).toBeVisible();
    await audit(page);
  });
}

test("keyboard-only party: Tab to start, answer with Enter, skip the leftovers screen", async ({ page }) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/party");
  await expect(page.getByRole("heading", { name: "Last engineer standing" })).toBeVisible();
  const focusedName = () =>
    page.evaluate(() => (document.activeElement as HTMLElement | null)?.innerText?.trim() ?? "");
  let found = false;
  for (let i = 0; i < 80 && !found; i++) {
    await page.keyboard.press("Tab");
    found = (await focusedName()) === "Start the party";
  }
  expect(found, "Start the party is reachable with Tab").toBe(true);
  await page.keyboard.press("Enter");

  const input = page.locator("#party-answer");
  await expect(input).toBeFocused();
  const p = await partyPrompt(page);
  await page.keyboard.type(p.answers[0]!.name);
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("said")).toHaveCount(1);
  await expect(input).toBeFocused(); // next player's turn, same screen: focus stays in the box

  await page.clock.fastForward(26_000);
  const skip = page.getByRole("button", { name: "Skip" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(input).toBeFocused();
});
