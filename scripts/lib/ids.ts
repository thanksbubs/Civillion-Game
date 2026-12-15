import type { TopicId } from "../../src/engine/types.ts";

/** Short id prefixes per topic (prompt ids look like "geo-retaining-wall-types"). */
export const ID_PREFIX: Record<TopicId, string> = {
  "statics-dynamics": "sta",
  "mechanics-of-materials": "mom",
  materials: "mat",
  "structural-analysis": "ana",
  "structural-design": "des",
  geotechnical: "geo",
  "fluids-hydraulics": "flu",
  "hydrology-water-resources": "hyd",
  environmental: "env",
  transportation: "tra",
  surveying: "sur",
  "construction-management": "cm",
  "engineering-economics": "eco",
  "ethics-practice": "eth",
  "codes-standards": "cod",
  "math-statistics": "mth",
  "history-famous-structures": "his",
  "industry-jobsite": "job",
};

const SKIP = new Set([
  "name",
  "a",
  "an",
  "one",
  "any",
  "the",
  "of",
  "or",
  "and",
  "to",
  "in",
  "for",
  "from",
  "used",
  "you",
  "your",
  "that",
  "by",
  "with",
  "on",
  "its",
  "is",
  "can",
  "might",
  "would",
  "like",
  "not",
  "just",
  "other",
  "than",
]);

export function slugFor(topic: TopicId, text: string, maxWords = 5): string {
  const words = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter((w) => w && !SKIP.has(w))
    .slice(0, maxWords);
  return [ID_PREFIX[topic], ...words].join("-");
}
