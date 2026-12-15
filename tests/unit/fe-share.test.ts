import { describe, expect, it } from "vitest";
import { FE_AREAS, feAreaReport, feVerdict, feWeight, pickFeRound } from "../../src/engine/fe.ts";
import { seeded } from "../../src/engine/rng.ts";
import { shareText } from "../../src/engine/share.ts";
import { MAX_POINTS, TIERS, feetFor, heightVerdict, type Milestone } from "../../src/engine/scoring.ts";
import type { FeArea, PromptMeta } from "../../src/engine/types.ts";

describe("FE knowledge areas", () => {
  it("matches the NCEES FE Civil spec: 14 areas, 110 questions", () => {
    expect(FE_AREAS).toHaveLength(14);
    const mins = FE_AREAS.reduce((n, a) => n + a.min, 0);
    const maxs = FE_AREAS.reduce((n, a) => n + a.max, 0);
    expect(mins).toBeLessThanOrEqual(110);
    expect(maxs).toBeGreaterThanOrEqual(110);
    expect(feWeight("geotechnical")).toBe(12.5);
    expect(feWeight("ethics")).toBe(5);
  });
  it("weights rounds toward the heavier areas", () => {
    const index: PromptMeta[] = FE_AREAS.flatMap((a) =>
      Array.from({ length: 10 }, (_, i) => ({
        id: `${a.id}-${i}`,
        topic: "geotechnical" as const,
        text: "Name a x",
        difficulty: "fe" as const,
        fe: [a.id],
        addedOn: "2026-01-01",
        answerCount: 30,
      })),
    );
    const counts = new Map<FeArea, number>();
    const rng = seeded("fe");
    for (let r = 0; r < 400; r++)
      for (const p of pickFeRound(index, 7, rng)) counts.set(p.fe[0]!, (counts.get(p.fe[0]!) ?? 0) + 1);
    expect(counts.get("geotechnical")!).toBeGreaterThan(counts.get("ethics")!);
    const one = pickFeRound(index, 7, seeded("one"));
    expect(new Set(one.map((p) => p.id)).size).toBe(7);
    expect(new Set(one.map((p) => p.fe[0])).size).toBe(7); // spread across areas
  });
  it("reports weak areas", () => {
    const rep = feAreaReport([
      { fe: ["geotechnical"], points: 0, missed: true },
      { fe: ["geotechnical"], points: 10, missed: false },
      { fe: ["surveying"], points: 85, missed: false },
    ]);
    const geo = rep.find((r) => r.area === "geotechnical")!;
    expect(geo).toMatchObject({ prompts: 2, points: 10, misses: 1 });
    expect(feVerdict(geo)).toBe("weak");
    expect(feVerdict(rep.find((r) => r.area === "surveying")!)).toBe("strong");
  });
});

describe("scoring and sharing", () => {
  it("uses the career-ladder tiers", () => {
    expect(TIERS.map((t) => `${t.name}:${t.points}`)).toEqual([
      "Engineering Student:10",
      "Overdesigned:15",
      "Engineer in Training:30",
      "Mid-Level Engineer:60",
      "Professional Engineer:85",
      "Principal Engineer:100",
    ]);
    expect(feetFor(MAX_POINTS)).toBe(2800);
  });
  it("shares squares, height and link without spoilers", () => {
    const txt = shareText({
      title: "Civillion #42",
      tiers: [3, 1, 0, 5, null, 2, 4],
      ft: 1240,
      verdict: "Taller than the Eiffel Tower",
      url: "https://example.test",
    });
    expect(txt).toBe("Civillion #42 🏗️ 1,240 ft\n🟦🟨⬜🟧⬛🟩🟪\nTaller than the Eiffel Tower\nhttps://example.test");
  });
  it("phrases height verdicts", () => {
    const ms: Milestone[] = [
      { name: "Eiffel Tower", short: "Eiffel", ft: 1083, city: "Paris", article: true, source: "" },
      { name: "Burj Khalifa", short: "Burj", ft: 2717, city: "Dubai", article: false, source: "" },
    ];
    expect(heightVerdict(ms, 1000)).toBe("83 ft short of the Eiffel Tower");
    expect(heightVerdict(ms, 1100)).toBe("Taller than the Eiffel Tower (1,083 ft)");
    expect(heightVerdict(ms, 2800)).toMatch(/Taller than Burj Khalifa/);
  });
});

describe("tower milestones", async () => {
  const { milestones } = (await import("../../content/milestones.json")).default as { milestones: Milestone[] };
  it("are sorted, sourced and end at the tallest building on Earth", () => {
    const ft = milestones.map((m) => m.ft);
    expect(ft).toEqual(ft.slice().sort((a, b) => a - b));
    for (const m of milestones) expect(m.source).toMatch(/^https:\/\//);
    expect(milestones.at(-1)!.name).toBe("Burj Khalifa");
    expect(milestones.at(-1)!.ft).toBe(2717);
  });
  it("cover the whole scoring range", () => {
    expect(milestones[0]!.ft).toBeLessThanOrEqual(200);
    expect(milestones.at(-1)!.ft).toBeLessThanOrEqual(feetFor(MAX_POINTS));
  });
});
