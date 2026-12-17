import AxeBuilder from "@axe-core/playwright";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, type Page } from "@playwright/test";

interface A {
  name: string;
  tier: number;
}
interface P {
  id: string;
  text: string;
  answers: A[];
}
const DIR = join(import.meta.dirname, "../../public/content");
/** Built bundles, keyed by prompt text (tests look answers up from what's on screen). */
export const BY_TEXT = new Map<string, P>();
for (const f of readdirSync(DIR))
  for (const p of (JSON.parse(readFileSync(join(DIR, f), "utf8")) as { prompts: P[] }).prompts) BY_TEXT.set(p.text, p);

export async function currentPrompt(page: Page): Promise<P> {
  const input = page.locator("#answer");
  await expect(input).toBeEnabled();
  const text = (await page.locator("#prompt-text").textContent())!.trim();
  const p = BY_TEXT.get(text);
  if (!p) throw new Error(`prompt not in bundles: ${text}`);
  return p;
}

/** Answer the current prompt with an answer of the given tier (or the first answer). */
export async function answer(page: Page, tier = 0): Promise<A> {
  const p = await currentPrompt(page);
  const a = p.answers.find((x) => x.tier === tier) ?? p.answers[0]!;
  await page.locator("#answer").fill(a.name);
  await page.locator("#answer").press("Enter");
  await expect(page.getByTestId("reveal")).toBeVisible();
  return a;
}

export async function next(page: Page) {
  await page.getByTestId("next").click();
}

/** Start the browser with a theme preference (dark is the app default), unless the page already saved settings. */
export async function useTheme(page: Page, theme: "light" | "dark" | "system") {
  await page.addInitScript((t) => {
    if (!localStorage.getItem("civillion:settings"))
      localStorage.setItem("civillion:settings", JSON.stringify({ state: { theme: t }, version: 1 }));
  }, theme);
}

/** axe WCAG 2.1 AA audit of the current page; fails with the list of violations. */
export async function audit(page: Page) {
  const r = await new AxeBuilder({ page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"] })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    r.violations.map(
      (v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.html.slice(0, 160)}`).join(", ")}`,
    ),
  ).toEqual([]);
}

/** The party prompt on screen, with its full answer list. */
export async function partyPrompt(page: Page): Promise<P> {
  const h = page.locator("#party-prompt");
  await expect(h).not.toHaveText("Loading…");
  const text = (await h.textContent())!.trim();
  const p = BY_TEXT.get(text);
  if (!p) throw new Error(`prompt not in bundles: ${text}`);
  return p;
}

/** Answers already said in the current party prompt. */
export async function partySaid(page: Page): Promise<string[]> {
  return page.getByTestId("said-list").getByTestId("answer-name").allTextContents();
}

/** Type a valid answer nobody has said yet and wait for the turn to pass. */
export async function partyAnswer(page: Page): Promise<A> {
  const p = await partyPrompt(page);
  const said = new Set(await partySaid(page));
  const a = p.answers.find((x) => !said.has(x.name))!;
  const before = said.size;
  await page.locator("#party-answer").fill(a.name);
  await page.locator("#party-answer").press("Enter");
  await expect(page.getByTestId("said")).toHaveCount(before + 1);
  return a;
}
