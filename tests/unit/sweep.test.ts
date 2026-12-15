/** ~230 common English and generic engineering words against every prompt. Every hit is reported. */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ROOT, loadPrompts } from "../../scripts/lib/content.ts";
import { allowKey, runSweep, COMMON_WORDS } from "../../scripts/lib/sweep.ts";

const allowFile = join(ROOT, "content/sweep-allow.json");
const allow: Record<string, string> = existsSync(allowFile) ? JSON.parse(readFileSync(allowFile, "utf8")) : {};
const prompts = loadPrompts();
const hits = runSweep(prompts);

describe("common-word sweep", () => {
  it("uses about 200 words", () => {
    expect(COMMON_WORDS.length).toBeGreaterThanOrEqual(200);
  });
  it("reports every match, and none are unexplained", () => {
    const report = hits.map(
      (h) => `${h.word} → ${h.answer} [T${h.tier}] via ${h.via}${h.exactName ? " (exact name)" : ""} (${h.promptId})`,
    );
    console.info(
      `sweep: ${hits.length} hits (${hits.filter((h) => h.exactName).length} exact answer names)\n  ` +
        report.join("\n  "),
    );
    const flagged = hits
      .filter((h) => !h.exactName && !allow[allowKey(h)])
      .map((h) => `${h.word} → ${h.answer} (${h.promptId}) via ${h.via}`);
    expect(flagged).toEqual([]);
  });
  it("keeps non-exact hits near zero", () => {
    const nonExact = hits.filter((h) => !h.exactName);
    expect(nonExact.length).toBeLessThanOrEqual(Math.max(10, Math.ceil(prompts.length * 0.05)));
  });
  it("has no stale allow-list entries", () => {
    const live = new Set(hits.map(allowKey));
    expect(Object.keys(allow).filter((k) => !live.has(k))).toEqual([]);
  });
});
