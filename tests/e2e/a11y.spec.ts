import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { answer, next } from "./helpers.ts";

async function audit(page: import("@playwright/test").Page) {
  const r = await new AxeBuilder({ page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"] }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}

for (const theme of ["light", "dark"] as const) {
  test(`axe: home, play, results, stats (${theme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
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
