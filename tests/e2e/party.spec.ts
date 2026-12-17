/** Same-screen Hard Hat Party (works offline). Time is driven with Playwright's fake clock. */
import { expect, test } from "@playwright/test";
import { audit, partyAnswer, partyPrompt, partySaid } from "./helpers.ts";

test("same-screen party: turns, a lost hard hat, the leftovers screen, a winner and a rematch", async ({ page }) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/party");
  await expect(page.getByRole("heading", { name: "Last engineer standing" })).toBeVisible();
  await page.getByRole("radiogroup", { name: "Hard hats each" }).getByRole("radio", { name: "1" }).click();
  await page.getByLabel("Player 1 name").fill("Ada");
  await page.getByLabel("Player 2 name").fill("Bea");
  await page.getByRole("button", { name: "Add player" }).click();
  await page.getByLabel("Player 3 name").fill("Cy");
  await page.getByRole("button", { name: "Start the party" }).click();

  await expect(page.getByTestId("turn-banner")).toHaveText("Ada’s turn");
  await expect(page.locator('[data-testid="seat"][data-turn]')).toContainText("Ada");
  const first = await partyAnswer(page);
  await expect(page.getByTestId("turn-banner")).toHaveText("Bea’s turn");

  // Wrong and repeated answers cost nothing but time.
  await page.locator("#party-answer").fill("zzzqqq");
  await page.locator("#party-answer").press("Enter");
  await expect(page.locator("#party-feedback")).toHaveText("Not on our list. Keep trying!");
  await page.locator("#party-answer").fill(first.name);
  await page.locator("#party-answer").press("Enter");
  await expect(page.locator("#party-feedback")).toHaveText("Already said. Try another.");
  expect(await partySaid(page)).toEqual([first.name]);

  // Bea runs out of time: with one hard hat she's out.
  const prompt = await partyPrompt(page);
  await page.clock.fastForward(26_000);
  await expect(page.getByRole("heading", { name: "Bea is out!" })).toBeVisible();
  const rare = await page.getByTestId("left-rare").getByTestId("answer-name").allTextContents();
  const common = await page.getByTestId("left-common").getByTestId("answer-name").allTextContents();
  expect(rare).toHaveLength(5);
  expect(common).toHaveLength(5);
  expect(rare.filter((x) => common.includes(x))).toEqual([]);
  expect([...rare, ...common]).not.toContain(first.name);
  const tierOf = (n: string) => prompt.answers.find((a) => a.name === n)!.tier;
  expect(Math.min(...rare.map(tierOf))).toBeGreaterThanOrEqual(Math.max(...common.map(tierOf)));
  await audit(page);

  // The 7 s screen ends by itself; the player after the one who lost goes first.
  await page.clock.fastForward(7_500);
  await expect(page.getByTestId("turn-banner")).toHaveText("Cy’s turn");
  await expect(page.locator('[data-testid="seat"][data-out]')).toContainText("Bea");
  await audit(page);

  // Cy's last hard hat ends the game at once.
  await page.clock.fastForward(26_000);
  await expect(page.getByRole("heading", { name: "Ada is the last engineer standing!" })).toBeVisible();
  await expect(page.getByText("Cy ran out of time")).toBeVisible();
  await expect(page.locator("#left-rare")).toBeVisible();
  await expect(page.locator("#left-common")).toBeVisible();
  await audit(page);

  await page.getByRole("button", { name: "Rematch" }).click();
  await expect(page.getByTestId("turn-banner")).toHaveText("Ada’s turn");
  await expect(page.locator('[data-testid="hat"][data-on]')).toHaveCount(3);
});

test("party setup: online rooms explain themselves when there's no server", async ({ page }) => {
  await page.goto("/party");
  await expect(page.getByText("Online rooms need the Civillion server")).toBeVisible();
  await audit(page);
});
