/**
 * Online features against the local stack (Postgres + PostgREST + Deno Edge Functions): npm run e2e:backend
 * Each test gets a fresh browser context, so a fresh anonymous player.
 */
import { expect, test, type Page } from "@playwright/test";
import { answer, audit, currentPrompt, next, useTheme } from "./helpers.ts";

const TIERS = [0, 1, 2, 3, 4, 5, 0];
const POINTS = [10, 15, 30, 60, 85, 100];

async function playDaily(page: Page, tiers = TIERS) {
  for (const t of tiers) {
    await answer(page, t);
    await next(page);
  }
  await expect(page).toHaveURL(/\/results\/daily-/);
}

async function skipDaily(page: Page) {
  for (let i = 0; i < 7; i++) {
    await expect(page.locator("#answer")).toBeEnabled();
    await page.getByRole("button", { name: "Skip this prompt" }).click();
    await next(page);
  }
  await expect(page).toHaveURL(/\/results\/daily-/);
}

test("ranked daily: scored by the server, answers never fetched before the end", async ({ page }) => {
  const contentRequests: string[] = [];
  page.on("request", (r) => {
    if (/\/content\/[a-z-]+\.json/.test(r.url())) contentRequests.push(r.url());
  });
  await page.goto("/daily");
  await currentPrompt(page);
  await page.locator("#answer").fill("qqq nothing like it");
  await page.locator("#answer").press("Enter");
  await expect(page.locator("#feedback")).toHaveText(/Not on our list/);
  await playDaily(page);
  expect(contentRequests).toEqual([]);

  const ft = TIERS.reduce((n, t) => n + POINTS[t]!, 0) * 4;
  await expect(page.getByText(`${ft.toLocaleString("en-US")} ft`).first()).toBeVisible();
  await expect(page.getByText("unranked")).toHaveCount(0);
  // The review lists every answer (from the server's reveal)
  await expect(page.getByTestId("review-answer").first()).toBeVisible();

  await page.goto("/leaderboards");
  const mine = page.getByTestId("lb-me");
  await expect(mine).toContainText("You");
  await expect(mine).toContainText(`${ft.toLocaleString("en-US")} ft`);
  await expect(page.getByText("You’re playing as a guest")).toBeVisible();

  // One attempt: the daily now opens the results
  await page.goto("/daily");
  await expect(page).toHaveURL(/\/results\/daily-/);
});

test("reloading mid-round resumes on the same prompt with the server's clock", async ({ page }) => {
  await page.goto("/daily");
  await answer(page, 2);
  await next(page);
  const second = await currentPrompt(page);
  await page.waitForTimeout(3000);
  await page.reload();
  const again = await currentPrompt(page);
  expect(again.text).toBe(second.text);
  const secs = Number(await page.getByTestId("timer-secs").textContent());
  expect(secs).toBeLessThanOrEqual(23);
  // Finish (skipping) and the first answer still counts
  for (let i = 1; i < 7; i++) {
    await expect(page.locator("#answer")).toBeEnabled();
    await page.getByRole("button", { name: "Skip this prompt" }).click();
    await next(page);
  }
  await expect(page).toHaveURL(/\/results\/daily-/);
  await expect(page.getByText(`${(30 * 4).toLocaleString("en-US")} ft`).first()).toBeVisible();
});

test("a guest creates an account and appears on the public leaderboard by name", async ({ page, browser }) => {
  await page.goto("/daily");
  await answer(page, 1);
  await next(page);
  for (let i = 1; i < 7; i++) {
    await expect(page.locator("#answer")).toBeEnabled();
    await page.getByRole("button", { name: "Skip this prompt" }).click();
    await next(page);
  }
  await expect(page).toHaveURL(/\/results\/daily-/);

  const name = `Tester ${Math.random().toString(36).slice(2, 7)}`;
  await page.goto("/account");
  await expect(page.getByRole("heading", { name: "Save your progress" })).toBeVisible();
  await page.getByRole("button", { name: "Use a password instead" }).click();
  await page.getByLabel("Email").fill(`${name.replace(" ", ".").toLowerCase()}@example.test`);
  await page.getByLabel("Password").fill("steel-and-concrete");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByRole("heading", { name: "Signed in" })).toBeVisible();
  await page.getByLabel("Shown on leaderboards and in parties").fill(name);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("Saved.")).toBeVisible();

  // A signed-out visitor sees them on today's board
  const other = await browser.newPage();
  await other.goto("/leaderboards");
  await expect(other.getByTestId("lb-table")).toContainText(name);
  await other.close();
});

test("private groups: create, share the code, join from another device", async ({ page, browser }) => {
  await page.goto("/leaderboards");
  await page.getByLabel("New group").fill("Bridge club");
  await page.getByRole("button", { name: "Create" }).click();
  await expect(page.getByText(/Share the code [A-Z2-9]{6}/)).toBeVisible();
  const code = (await page.getByTestId("group-code").first().textContent())!.trim();
  await expect(page.getByTestId("lb-scope")).toHaveValue(/.+/);

  const friend = await browser.newPage();
  await friend.goto("/leaderboards");
  await friend.getByLabel("Join with a code").fill(code.toLowerCase());
  await friend.getByRole("button", { name: "Join" }).click();
  await expect(friend.getByText("Joined Bridge club.")).toBeVisible();
  await expect(friend.getByTestId("group-list")).toContainText("2 members");
  await friend.close();
});

test("if the server is unreachable the daily still plays, unranked", async ({ page }) => {
  await page.route("**/functions/v1/daily", (r) => r.abort("connectionrefused"));
  await page.goto("/daily");
  await skipDaily(page);
  await expect(page.getByText("unranked (played offline)")).toBeVisible();
});

for (const theme of ["light", "dark"] as const) {
  test(`axe: leaderboards and account (${theme})`, async ({ page }) => {
    await useTheme(page, theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/daily");
    await skipDaily(page);
    await page.goto("/leaderboards");
    await expect(page.getByTestId("lb-me")).toBeVisible();
    await page.getByPlaceholder("Thursday study group").fill("Axe crew");
    await page.getByRole("button", { name: "Create" }).click();
    await expect(page.getByTestId("group-code")).toBeVisible();
    await audit(page);
    if (process.env.SHOTS_BACKEND) {
      // design screenshots of a populated board (npm run e2e:backend with SHOTS_BACKEND=1)
      for (const [w, h] of [[390, 844], [1280, 800]] as const) {
        await page.setViewportSize({ width: w, height: h });
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: `screenshots/after/41-leaderboards-${w}-${theme}.png`, fullPage: true });
      }
    }
    await page.getByRole("tab", { name: "Streaks" }).click();
    await audit(page);
    await page.goto("/account");
    await expect(page.getByRole("button", { name: "Continue with Google" })).toBeVisible();
    await audit(page);
    await page.getByRole("button", { name: "Use a password instead" }).click();
    await audit(page);
  });
}
