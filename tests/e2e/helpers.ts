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
for (const f of readdirSync(DIR)) for (const p of (JSON.parse(readFileSync(join(DIR, f), "utf8")) as { prompts: P[] }).prompts) BY_TEXT.set(p.text, p);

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
  await expect(page.locator(".reveal")).toBeVisible();
  return a;
}

export async function next(page: Page) {
  await page.locator(".reveal .btn").click();
}

/** axe WCAG 2.1 AA audit of the current page; fails with the list of violations. */
export async function audit(page: Page) {
  const r = await new AxeBuilder({ page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"] }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}
