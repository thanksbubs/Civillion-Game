import { expect, test } from "@playwright/test";
import { answer, next } from "./helpers.ts";

test("practice works offline once the app has loaded", async ({ page, context }) => {
  await page.goto("/");
  // wait for the service worker to install and precache the shell + topic bundles
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller)
      await new Promise<void>((r) =>
        navigator.serviceWorker.addEventListener("controllerchange", () => r(), { once: true }),
      );
    return reg.active?.state;
  });
  await context.setOffline(true);
  await page.goto("/practice");
  for (let i = 0; i < 7; i++) {
    await answer(page, 1);
    await next(page);
  }
  await expect(page).toHaveURL(/results/);
  await expect(page.getByTestId("review-item")).toHaveCount(7);
});
