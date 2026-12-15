/** Tests over the real answer bank in content/topics. */
import { describe, expect, it } from "vitest";
import { readTopicFiles, toMeta } from "../../scripts/lib/content.ts";
import { validateFiles } from "../../scripts/lib/validate.ts";
import { compilePrompt, match } from "../../src/engine/match.ts";

const { issues, prompts } = validateFiles(readTopicFiles());

describe("answer bank", () => {
  it("passes the content validator with no errors", () => {
    expect(issues.filter((i) => i.level === "error").map((i) => `${i.where}: ${i.msg}`)).toEqual([]);
  });

  it("matches every alias of every answer to its own answer", () => {
    const failures: string[] = [];
    for (const p of prompts) {
      const cp = compilePrompt(p);
      p.answers.forEach((a, i) => {
        for (const form of [a.name, ...(a.aliases ?? [])]) {
          const r = match(cp, form);
          if (r.kind !== "match" || r.answer.i !== i)
            failures.push(`${p.id}: "${form}" → ${r.kind === "match" ? r.answer.name : r.kind}`);
        }
      });
    }
    expect(failures).toEqual([]);
  });

  it("never lets two answers in a prompt share a key", () => {
    const shared: string[] = [];
    for (const p of prompts) {
      const owner = new Map<string, string>();
      for (const a of compilePrompt(p).answers)
        for (const k of a.keys) {
          const prev = owner.get(k.k);
          if (prev && prev !== a.name) shared.push(`${p.id}: "${k.k}" is both ${prev} and ${a.name}`);
          owner.set(k.k, a.name);
        }
    }
    expect(shared).toEqual([]);
  });

  it("ships prompt metadata without answers", () => {
    for (const p of prompts.slice(0, 20)) {
      const m = toMeta(p) as unknown as Record<string, unknown>;
      expect(m.answers).toBeUndefined();
      expect(m.answerCount).toBe(p.answers.length);
    }
  });
});
