import { describe, expect, it } from "vitest";
import { addDays, dailyNumber, dateKey, daysBetween, msUntilNextDay } from "../../src/engine/dates.ts";
import { createScheduler, pickPracticeRound, DIFFICULTY_RANK } from "../../src/engine/schedule.ts";
import { TOPIC_IDS } from "../../src/engine/topics.ts";
import { seeded } from "../../src/engine/rng.ts";
import type { Difficulty, PromptMeta, TopicId } from "../../src/engine/types.ts";
import { loadPrompts, toMeta } from "../../scripts/lib/content.ts";

const EPOCH = "2027-01-01";
const DAYS = 365;

/** 18 topics × 17 prompts: 5 intro, 9 FE, 3 practitioner each. */
function synthetic(): PromptMeta[] {
  const out: PromptMeta[] = [];
  const diffs: Difficulty[] = [...Array(5).fill("intro"), ...Array(9).fill("fe"), ...Array(3).fill("practitioner")];
  for (const t of TOPIC_IDS)
    diffs.forEach((d, i) =>
      out.push({
        id: `${t}-${i}`,
        topic: t,
        text: `Name a ${t} thing ${i}`,
        difficulty: d,
        fe: [],
        addedOn: "2026-06-01",
        answerCount: 30,
      }),
    );
  return out;
}

function runYear(index: PromptMeta[], epoch = EPOCH) {
  const s = createScheduler(index, { epoch });
  return Array.from({ length: DAYS }, (_, d) => s.day(addDays(epoch, d)));
}

describe("dates (America/New_York rollover)", () => {
  it("rolls over at midnight Eastern in winter (UTC−5) and summer (UTC−4)", () => {
    expect(dateKey(Date.parse("2026-12-15T04:59:59Z"))).toBe("2026-12-14");
    expect(dateKey(Date.parse("2026-12-15T05:00:00Z"))).toBe("2026-12-15");
    expect(dateKey(Date.parse("2026-07-01T03:59:59Z"))).toBe("2026-06-30");
    expect(dateKey(Date.parse("2026-07-01T04:00:00Z"))).toBe("2026-07-01");
  });
  it("numbers dailies from the epoch", () => {
    expect(dailyNumber(EPOCH, EPOCH)).toBe(1);
    expect(dailyNumber("2027-12-31", EPOCH)).toBe(365);
    expect(daysBetween("2027-03-13", "2027-03-15")).toBe(2); // across DST change
    expect(addDays("2027-02-28", 1)).toBe("2027-03-01");
  });
  it("counts down to the next Eastern midnight", () => {
    const now = Date.parse("2026-12-15T04:00:00Z"); // 11 PM Eastern
    const ms = msUntilNextDay(now);
    expect(Math.abs(ms - 3_600_000)).toBeLessThanOrEqual(1000);
  });
});

describe("daily schedule (365 days, synthetic bank)", () => {
  const index = synthetic();
  const year = runYear(index);

  it("is deterministic", () => {
    const again = runYear(index.slice().reverse());
    expect(again.map((d) => d.map((p) => p.id))).toEqual(year.map((d) => d.map((p) => p.id)));
  });
  it("has 7 distinct prompts from 7 distinct topics every day", () => {
    for (const day of year) {
      expect(day).toHaveLength(7);
      expect(new Set(day.map((p) => p.id)).size).toBe(7);
      expect(new Set(day.map((p) => p.topic)).size).toBe(7);
    }
  });
  it("never repeats a prompt within 30 days", () => {
    const last = new Map<string, number>();
    year.forEach((day, d) => {
      for (const p of day) {
        const prev = last.get(p.id);
        if (prev !== undefined) expect(d - prev).toBeGreaterThan(30);
        last.set(p.id, d);
      }
    });
  });
  it("balances topics", () => {
    const count = new Map<TopicId, number>();
    for (const day of year) for (const p of day) count.set(p.topic, (count.get(p.topic) ?? 0) + 1);
    const n = [...count.values()];
    expect(count.size).toBe(18);
    expect(Math.max(...n) - Math.min(...n)).toBeLessThanOrEqual(2);
  });
  it("orders each day easy to hard with a 2 intro / 4 FE / 1 practitioner mix", () => {
    for (const day of year) {
      const ranks = day.map((p) => DIFFICULTY_RANK[p.difficulty]);
      expect(ranks).toEqual(ranks.slice().sort((a, b) => a - b));
      expect(day.map((p) => p.difficulty)).toEqual(["intro", "intro", "fe", "fe", "fe", "fe", "practitioner"]);
    }
  });
  it("returns nothing before the epoch", () => {
    expect(createScheduler(index, { epoch: EPOCH }).day("2026-12-31")).toEqual([]);
  });
});

describe("schedule stability as content changes", () => {
  const base = synthetic();
  it("adding a prompt with a later addedOn never changes earlier days", () => {
    const added: PromptMeta = { ...base[0]!, id: "zzz-new", addedOn: addDays(EPOCH, 100) };
    const a = runYear(base);
    const b = runYear([...base, added]);
    for (let d = 0; d < 100; d++) expect(b[d]!.map((p) => p.id)).toEqual(a[d]!.map((p) => p.id));
    expect(
      b
        .slice(0, 100)
        .flat()
        .some((p) => p.id === "zzz-new"),
    ).toBe(false);
  });
  it("retiring a prompt only changes days from its retirement", () => {
    const year = runYear(base);
    const victim = year[150]![0]!.id;
    const retired = base.map((p) => (p.id === victim ? { ...p, retiredOn: addDays(EPOCH, 120) } : p));
    const b = runYear(retired);
    for (let d = 0; d < 120; d++) expect(b[d]!.map((p) => p.id)).toEqual(year[d]!.map((p) => p.id));
    expect(
      b
        .slice(120)
        .flat()
        .some((p) => p.id === victim),
    ).toBe(false);
  });
});

describe("daily schedule on the real bank", () => {
  const index = loadPrompts().map(toMeta);
  const topics = new Set(index.map((p) => p.topic)).size;
  const year = runYear(index);
  // The 30-day no-repeat window needs at least 7 × 31 prompts; smaller banks reuse the least recently used.
  const bigEnough = index.length >= 7 * 31;
  it("is valid for 365 days", () => {
    const last = new Map<string, number>();
    year.forEach((day, d) => {
      expect(day).toHaveLength(7);
      expect(new Set(day.map((p) => p.id)).size).toBe(7);
      // Distinct topics whenever the bank has at least 7 topics.
      if (topics >= 7) expect(new Set(day.map((p) => p.topic)).size).toBe(7);
      for (const p of day) {
        const prev = last.get(p.id);
        if (prev !== undefined && bigEnough) expect(d - prev).toBeGreaterThan(30);
        last.set(p.id, d);
      }
    });
  });
  it.runIf(bigEnough)("balances topics on the real bank", () => {
    const count = new Map<string, number>();
    for (const day of year) for (const p of day) count.set(p.topic, (count.get(p.topic) ?? 0) + 1);
    const n = [...count.values()];
    expect(Math.max(...n) / Math.min(...n)).toBeLessThan(1.5);
  });
});

describe("practice rounds", () => {
  const index = synthetic();
  it("uses only the chosen topics and spreads across them", () => {
    const r = pickPracticeRound(index, ["geotechnical", "surveying"], 7, seeded("x"));
    expect(r).toHaveLength(7);
    expect(new Set(r.map((p) => p.topic))).toEqual(new Set(["geotechnical", "surveying"]));
    expect(new Set(r.map((p) => p.id)).size).toBe(7);
  });
  it("uses every topic when none are chosen and avoids recent prompts", () => {
    const recent = new Set(
      index
        .filter((p) => p.topic === "materials")
        .slice(0, 15)
        .map((p) => p.id),
    );
    const r = pickPracticeRound(index, ["materials"], 2, seeded("y"), recent);
    for (const p of r) expect(recent.has(p.id)).toBe(false);
    expect(pickPracticeRound(index, [], 7, seeded("z"))).toHaveLength(7);
  });
});
