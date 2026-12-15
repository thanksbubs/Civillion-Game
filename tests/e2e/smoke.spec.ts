import { expect, test } from "@playwright/test";

test("home renders the game name", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Civillion" })).toBeVisible();
});
