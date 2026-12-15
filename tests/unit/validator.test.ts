import { describe, expect, it } from "vitest";
import { validateFiles } from "../../scripts/lib/validate.ts";
import type { Prompt } from "../../src/engine/types.ts";
import { raw } from "./helpers.ts";

const tiers = (n: number) =>
  Array.from({ length: 6 }, (_, t) =>
    Array.from({ length: n }, (_, j) => `Answer${String.fromCharCode(97 + t)}${String.fromCharCode(97 + j)}`).join(";"),
  );
const good = (id: string, text: string): Prompt => ({ ...raw(text, tiers(3), id), topic: "geotechnical" });
const file = (prompts: unknown[], topic = "geotechnical") => [{ file: `/x/${topic}.json`, raw: { topic, prompts } }];
const errorsOf = (files: Parameters<typeof validateFiles>[0]) =>
  validateFiles(files)
    .issues.filter((i) => i.level === "error")
    .map((i) => i.msg);

describe("content validator", () => {
  it("accepts a well-formed prompt", () => {
    expect(errorsOf(file([good("geo-a", "Name a thing in soil A")]))).toEqual([]);
  });
  it("rejects malformed rows", () => {
    const bad = { ...good("geo-a", "Name a soil thing"), difficulty: "expert" };
    expect(errorsOf(file([bad])).join()).toMatch(/difficulty/);
    const noName = good("geo-b", "Name a soil thing");
    (noName.answers[0] as { name?: string }).name = "";
    expect(errorsOf(file([noName])).length).toBeGreaterThan(0);
    expect(errorsOf([{ file: "/x/geotechnical.json", raw: null, parseError: "Unexpected token" }]).join()).toMatch(
      /invalid JSON/,
    );
  });
  it("rejects prompts that don't start with 'Name a'", () => {
    expect(errorsOf(file([good("geo-a", "List a soil thing")])).join()).toMatch(/must start with/);
  });
  it("rejects duplicate prompt ids and texts", () => {
    const e = errorsOf(file([good("geo-a", "Name a soil thing"), good("geo-a", "Name a soil thing")]));
    expect(e.join()).toMatch(/duplicate prompt id/);
    expect(e.join()).toMatch(/duplicate prompt text/);
  });
  it("rejects empty tiers", () => {
    const p = good("geo-a", "Name a soil thing");
    p.answers = p.answers.filter((a) => a.tier !== 4);
    p.answers.push(
      ...good("geo-z", "Name x")
        .answers.filter((a) => a.tier === 0)
        .map((a) => ({ ...a, name: a.name + "q" })),
    );
    expect(errorsOf(file([p])).join()).toMatch(/tier 4 is empty/);
  });
  it("rejects prompts under 15 answers", () => {
    const p = { ...raw("Name a soil thing", tiers(2), "geo-a"), topic: "geotechnical" as const };
    expect(errorsOf(file([p])).join()).toMatch(/only 12 answers/);
  });
  it("rejects alias collisions", () => {
    const p = good("geo-a", "Name a soil thing");
    p.answers[0]!.aliases = [p.answers[5]!.name];
    expect(errorsOf(file([p])).join()).toMatch(/alias collision/);
  });
  it("rejects answers longer than 5 words", () => {
    const p = good("geo-a", "Name a soil thing");
    p.answers[0]!.name = "One two three four five six";
    expect(errorsOf(file([p])).join()).toMatch(/longer than 5 words/);
  });
  it("rejects near-duplicate prompts", () => {
    const a = good("geo-a", "Name a soil thing");
    const b = { ...good("geo-b", "Name a different soil thing"), answers: a.answers };
    expect(errorsOf(file([a, b])).join()).toMatch(/near-duplicate/);
  });
  it("rejects a prompt filed under the wrong topic", () => {
    const p = { ...good("geo-a", "Name a soil thing"), topic: "surveying" as const };
    expect(errorsOf(file([p])).join()).toMatch(/does not match file topic/);
  });
});
