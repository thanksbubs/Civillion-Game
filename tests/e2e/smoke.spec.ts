import { expect, test } from "@playwright/test";

test("home shows the daily, the modes and the nav", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Name the answer");
  await expect(page.getByRole("link", { name: /Play Daily #\d+/ })).toBeVisible();
  for (const h of ["Practice", "FE Exam Mode", "Hard Hat Party"]) await expect(page.getByRole("heading", { name: h })).toBeVisible();
  await page.getByRole("link", { name: "How to play" }).first().click();
  await expect(page.getByRole("heading", { name: "How to play", level: 1 })).toBeVisible();
  await expect(page.getByText("Principal Engineer").first()).toBeVisible();
});

test("unknown routes show a friendly 404", async ({ page }) => {
  await page.goto("/nope");
  await expect(page.getByRole("heading", { name: "Nothing built here yet" })).toBeVisible();
});
