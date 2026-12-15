import { describe, expect, it } from "vitest";
import type { Prompt, PromptMeta } from "../../src/engine/types.ts";
import { lazyLocalBackend } from "../../src/app/lib/round.ts";

const prompt: Prompt = {
  id: "geo-test",
  topic: "geotechnical",
  text: "Name a test",
  difficulty: "intro",
  fe: [],
  addedOn: "2026-12-15",
  answers: [
    { name: "Standard penetration test", tier: 0, aliases: ["SPT"] },
    { name: "Cone penetration test", tier: 3, aliases: ["CPT"] },
  ],
};
const { answers: _a, ...rest } = prompt;
const meta: PromptMeta = { ...rest, answerCount: 2 };

describe("lazyLocalBackend", () => {
  it("starts from the index before the answers arrive, then matches once they do", async () => {
    let release!: (p: Prompt[]) => void;
    let loads = 0;
    const b = lazyLocalBackend([meta], () => {
      loads++;
      return new Promise<Prompt[]>((r) => (release = r));
    });
    const s = await b.start();
    expect(s.prompts.map((p) => p.text)).toEqual(["Name a test"]);
    const g = b.guess(0, "cpt");
    release([prompt]);
    expect(await g).toEqual({ kind: "match", name: "Cone penetration test", tier: 3 });
    expect((await b.finish())[0]!.answers).toHaveLength(2);
    expect(loads).toBe(1);
  });

  it("retries the download on the next guess if it failed", async () => {
    let fail = true;
    const b = lazyLocalBackend([meta], async () => {
      if (fail) throw new Error("offline");
      return [prompt];
    });
    await b.start();
    await new Promise((r) => setTimeout(r, 0));
    fail = false;
    expect(await b.guess(0, "spt")).toMatchObject({ kind: "match", tier: 0 });
  });
});
