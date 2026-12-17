/**
 * Online Hard Hat Party: three browsers in one room over Realtime (the local stack's Realtime server,
 * driven by the unmodified supabase-js client). Covers joining by link and by code, turn order, a lost
 * hard hat, ready voting by non-hosts, the host's Skip, the 7 s screen ending on its own, elimination,
 * and the winner screen. Time is driven with each page's fake clock.
 */
import { expect, test, type Page } from "@playwright/test";
import { audit, partyAnswer, partySaid } from "./helpers.ts";

test("3-player online party with skip voting", async ({ browser, page: ada }, info) => {
  test.setTimeout(120_000);
  const ctxB = await browser.newContext(info.project.use);
  const ctxC = await browser.newContext(info.project.use);
  const bea = await ctxB.newPage();
  const cy = await ctxC.newPage();
  const all = [ada, bea, cy];
  for (const p of all) {
    await p.clock.install();
    await p.emulateMedia({ reducedMotion: "reduce" });
  }
  const ff = (ms: number) => Promise.all(all.map((p) => p.clock.fastForward(ms)));
  const banner = (p: Page) => p.getByTestId("turn-banner");
  const lost = (who: string, out = false) =>
    Promise.all(
      all.map((p) => expect(p.locator("#lost-h")).toHaveText(`${who} ${out ? "is out!" : "loses a hard hat"}`)),
    );
  const turnOf = async (who: Page, name: string) => {
    await expect(banner(who)).toHaveText("Your turn!");
    for (const p of all) if (p !== who) await expect(banner(p)).toHaveText(`${name} is answering…`);
  };

  // Ada hosts with 2 hard hats each.
  await ada.goto("/party");
  await ada.getByRole("radiogroup", { name: "Hard hats each" }).getByRole("radio", { name: "2" }).click();
  await ada.getByLabel("Your name").fill("Ada");
  await ada.getByRole("button", { name: "Create a room" }).click();
  const code = (await ada.getByTestId("room-code").textContent())!.trim();
  expect(code).toMatch(/^[A-Z]{4}$/);
  await expect(ada).toHaveURL(new RegExp(`/party/room/${code}$`));

  // Bea follows the invite link; Cy types the code.
  await bea.goto(`/party/room/${code}`);
  await bea.getByLabel("Your name").fill("Bea");
  await bea.getByRole("button", { name: "Join the party" }).click();
  await cy.goto("/party");
  await cy.getByLabel("Your name").fill("Cy");
  await cy.getByLabel("Join with a code").fill(code.toLowerCase());
  await cy.getByRole("button", { name: "Join", exact: true }).click();

  for (const p of all) await expect(p.getByTestId("seat")).toHaveText([/Ada/, /Bea/, /Cy/]);
  // Names never wrap a letter per line, even beside "You" and "host" on a phone.
  for (const p of all)
    for (const name of await p.getByTestId("seat-name").all()) {
      const lineHeight = await name.evaluate((el) => parseFloat(getComputedStyle(el).lineHeight) || 24);
      expect((await name.boundingBox())!.height).toBeLessThan(lineHeight * 2.5);
    }
  await expect(bea.getByText("Waiting for the host to start…")).toBeVisible();
  await audit(ada);
  await ada.getByRole("button", { name: "Start with 3 players" }).click();

  // Turn order follows the seats; only the player whose turn it is gets an answer box.
  await turnOf(ada, "Ada");
  await expect(bea.locator("#party-answer")).toHaveCount(0);
  const first = await partyAnswer(ada);
  await turnOf(bea, "Bea");
  await expect(cy.getByTestId("said")).toHaveCount(1);
  await bea.locator("#party-answer").fill("zzzqqq");
  await bea.locator("#party-answer").press("Enter");
  await expect(bea.locator("#party-feedback")).toHaveText("Not on our list. Keep trying!");
  await bea.locator("#party-answer").fill(first.name);
  await bea.locator("#party-answer").press("Enter");
  await expect(bea.locator("#party-feedback")).toHaveText("Already said. Try another.");
  expect(await partySaid(cy)).toEqual([first.name]);
  await audit(bea);

  // Bea's time runs out: everyone sees the lost-life screen with both lists.
  await ff(26_000);
  await lost("Bea");
  for (const p of all) {
    await expect(p.getByTestId("left-rare").getByTestId("left-answer")).toHaveCount(5);
    await expect(p.getByTestId("left-common").getByTestId("left-answer")).toHaveCount(5);
  }
  await audit(cy);

  // Non-hosts vote: one ready isn't enough...
  await bea.getByRole("button", { name: "Skip" }).click();
  await expect(bea.getByRole("button", { name: "Ready ✓" })).toBeDisabled();
  await expect(ada.getByText("1 of 2 ready")).toBeVisible();
  await expect(cy.locator("#lost-h")).toBeVisible();
  // ...all of them is. The player after the one who lost goes first.
  await cy.getByRole("button", { name: "Skip" }).click();
  await turnOf(cy, "Cy");
  await expect(ada.getByTestId("said")).toHaveCount(0); // new prompt

  await partyAnswer(cy);
  await turnOf(ada, "Ada");
  await ff(26_000);
  await lost("Ada");
  // The host's Skip moves everyone on at once.
  await ada.getByRole("button", { name: "Skip" }).click();
  await turnOf(bea, "Bea");

  // Bea loses her last hard hat; the screen ends by itself after 7 s.
  await ff(26_000);
  await lost("Bea", true);
  await ff(7_500);
  await turnOf(cy, "Cy");
  for (const p of all) await expect(p.locator('[data-testid="seat"][data-out]')).toContainText("Bea");

  await ff(26_000);
  await lost("Cy");
  await ada.getByRole("button", { name: "Skip" }).click();
  await turnOf(ada, "Ada"); // Bea is out, so Ada follows Cy
  await partyAnswer(ada);
  await turnOf(cy, "Cy");
  await ff(26_000);

  // Cy's last hard hat: game over everywhere, with the winner and both lists.
  await expect(ada.getByRole("heading", { name: "You’re the last engineer standing!" })).toBeVisible();
  for (const p of [bea, cy])
    await expect(p.getByRole("heading", { name: "Ada is the last engineer standing!" })).toBeVisible();
  for (const p of all) {
    await expect(p.locator("#left-rare")).toBeVisible();
    await expect(p.locator("#left-common")).toBeVisible();
  }
  await expect(bea.getByText("Waiting for the host to start a rematch…")).toBeVisible();
  await audit(ada);

  await ctxB.close();
  await ctxC.close();
});

test("a wrong room code says nobody is hosting", async ({ page }) => {
  await page.clock.install();
  await page.goto("/party");
  await page.getByLabel("Your name").fill("Dee");
  await page.getByLabel("Join with a code").fill("ZZZZ");
  await page.getByRole("button", { name: "Join", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Finding the party…" })).toBeVisible();
  await page.clock.fastForward(9_000);
  await expect(page.getByRole("heading", { name: "No party here yet" })).toBeVisible();
});

test("a player who reloads keeps their seat, and if the host's tab closes the next player takes over", async ({
  browser,
  page: ada,
}, info) => {
  test.setTimeout(90_000);
  const ctxB = await browser.newContext(info.project.use);
  const ctxC = await browser.newContext(info.project.use);
  const bea = await ctxB.newPage();
  const cy = await ctxC.newPage();
  for (const p of [ada, bea, cy]) await p.clock.install();
  await ada.goto("/party");
  await ada.getByLabel("Your name").fill("Ada");
  await ada.getByRole("button", { name: "Create a room" }).click();
  const code = (await ada.getByTestId("room-code").textContent())!.trim();
  for (const [p, name] of [
    [bea, "Bea"],
    [cy, "Cy"],
  ] as const) {
    await p.goto(`/party/room/${code}`);
    await p.getByLabel("Your name").fill(name);
    await p.getByRole("button", { name: "Join the party" }).click();
  }
  await expect(ada.getByTestId("seat")).toHaveCount(3);
  await ada.getByRole("button", { name: "Start with 3 players" }).click();
  await partyAnswer(ada);
  await expect(bea.getByTestId("turn-banner")).toHaveText("Your turn!");

  // Bea reloads mid-turn: same seat, still her turn.
  await bea.reload();
  await expect(bea.getByTestId("turn-banner")).toHaveText("Your turn!");
  await expect(bea.getByTestId("seat").filter({ hasText: "You" })).toContainText("Bea");
  await partyAnswer(bea);
  await expect(cy.getByTestId("turn-banner")).toHaveText("Your turn!");

  // Ada's tab closes. After a short grace, Bea (next seat) becomes host and the clock keeps running.
  await ada.close();
  await Promise.all([bea, cy].map((p) => p.clock.fastForward(5_000)));
  for (const p of [bea, cy]) {
    await expect(p.getByTestId("seat").filter({ hasText: "Ada" })).toContainText("left");
    await expect(p.getByTestId("seat").filter({ hasText: "Bea" })).toContainText("host");
  }
  await Promise.all([bea, cy].map((p) => p.clock.fastForward(26_000)));
  for (const p of [bea, cy]) await expect(p.locator("#lost-h")).toHaveText("Cy loses a hard hat");
  await bea.getByRole("button", { name: "Skip" }).click();
  await expect(bea.getByTestId("turn-banner")).toHaveText("Your turn!");

  await ctxB.close();
  await ctxC.close();
});
