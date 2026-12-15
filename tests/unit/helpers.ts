import type { Answer, Prompt, Tier } from "../../src/engine/types.ts";
import { compilePrompt, type CompiledPrompt } from "../../src/engine/match.ts";

/** Compact prompt builder: tiers given as "Name|alias|alias; Name2" strings, index = tier. */
export function mk(text: string, tiers: string[], id = "test-prompt"): CompiledPrompt {
  return compilePrompt(raw(text, tiers, id));
}
export function raw(text: string, tiers: string[], id = "test-prompt"): Prompt {
  const answers: Answer[] = tiers.flatMap((cell, tier) =>
    cell
      .split(";")
      .map((c) =>
        c
          .split("|")
          .map((x) => x.trim())
          .filter(Boolean),
      )
      .filter((al) => al.length)
      .map(([name, ...aliases]) => ({ name: name!, tier: tier as Tier, ...(aliases.length ? { aliases } : {}) })),
  );
  return { id, topic: "geotechnical", text, difficulty: "fe", fe: [], addedOn: "2026-01-01", answers };
}
