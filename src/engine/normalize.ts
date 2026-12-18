/**
 * Text normalization for answer matching. Pure, dependency-free, shared with Edge Functions.
 * See CLAUDE.md "Matching rules" before changing anything here: every change must keep the alias self-match,
 * key-collision and common-word sweep tests green.
 */

const GREEK: Record<string, string> = {
  α: "alpha",
  β: "beta",
  γ: "gamma",
  δ: "delta",
  ε: "epsilon",
  ϵ: "epsilon",
  ζ: "zeta",
  η: "eta",
  θ: "theta",
  ϑ: "theta",
  ι: "iota",
  κ: "kappa",
  λ: "lambda",
  μ: "mu",
  ν: "nu",
  ξ: "xi",
  π: "pi",
  ρ: "rho",
  σ: "sigma",
  ς: "sigma",
  τ: "tau",
  υ: "upsilon",
  φ: "phi",
  ϕ: "phi",
  χ: "chi",
  ψ: "psi",
  ω: "omega",
};
const GREEK_RE = /[α-ωϵϑϕς]/g;

function stemmedSet(words: readonly string[]): ReadonlySet<string> {
  return new Set(words.map(stem));
}

/** Dropped everywhere. */
export const STOPWORDS: ReadonlySet<string> = new Set(["a", "an", "the", "of", "and", "to"]);

/**
 * Words that take a letter designator ("Type A soil", "Class A fire", "Grade A", "Plan A"). After one of these,
 * "a" is the designator, not the article, so it is kept (otherwise "Type A" collapses to "type").
 */
export const LABEL_WORDS: ReadonlySet<string> = new Set([
  "type",
  "class",
  "grade",
  "category",
  "group",
  "level",
  "zone",
  "schedule",
  "division",
  "option",
  "plan",
  "table",
  "appendix",
  "part",
  "section",
  "exposure",
  "risk",
  "occupancy",
  "phase",
  "tier",
  "lane",
  "site",
  "soil",
  "series",
  "mode",
  "condition",
  "method",
  "profile",
  "unit",
  "line",
  "letter",
  "vitamin",
  "hepatitis",
]);

/**
 * Generic category words, dropped for "core" keys in every prompt. Each prompt also treats the content words of
 * its own text as category words (see promptCoreWords), so in "Name a load type" "snow" matches "Snow load", and
 * in "Name a kind of pressure" "gage" matches "Gage pressure" while "pressure" alone earns nothing.
 * Listed unstemmed; stemmed on construction.
 */
export const CORE_WORDS: ReadonlySet<string> = stemmedSet([
  "test",
  "testing",
  "method",
  "procedure",
  "equation",
  "formula",
  "law",
  "theory",
  "principle",
  "effect",
  "number",
  "astm",
  "model",
  "rule",
  "criterion",
  "criteria",
  "coefficient",
  "technique",
  "approach",
  "diagram",
  "chart",
  "no",
  "num",
]);

/** Prompt words that never act as category words (too generic to say what the prompt asks for). */
const PROMPT_FILLER: ReadonlySet<string> = new Set([
  "name",
  "something",
  "one",
  "any",
  "type",
  "kind",
  "used",
  "use",
  "or",
  "in",
  "for",
  "that",
  "you",
  "your",
  "would",
  "could",
  "might",
  "like",
  "not",
  "just",
  "other",
  "than",
  "from",
  "with",
  "on",
  "its",
  "it",
  "is",
  "can",
  "by",
  "as",
  "at",
  "be",
  "are",
  "us",
  "who",
  "what",
  "which",
  "way",
  "thing",
  "term",
  "common",
  "famou",
  "famous",
]);

/** Core words for a prompt: the global list plus the prompt text's own content words. */
export function promptCoreWords(promptText: string): ReadonlySet<string> {
  const out = new Set(CORE_WORDS);
  for (const t of tokens(promptText)) if (t.length >= 3 && !PROMPT_FILLER.has(t) && !/\d/.test(t)) out.add(t);
  return out;
}

/**
 * Words that are never a key on their own: never a single-word core key, never a single-word partial match,
 * never fuzzed. They still match an answer whose full name is exactly that word.
 */
export const BANNED_WORDS: ReadonlySet<string> = stemmedSet([
  // named in the spec
  "factor",
  "ratio",
  "power",
  "energy",
  "stress",
  "point",
  "line",
  "value",
  "boom",
  "car",
  "stiffness",
  // filler and non-answers
  "general",
  "simple",
  "standard",
  "normal",
  "regular",
  "total",
  "net",
  "gross",
  "average",
  "mean",
  "maximum",
  "minimum",
  "max",
  "min",
  "high",
  "low",
  "big",
  "small",
  "large",
  "long",
  "short",
  "good",
  "bad",
  "new",
  "old",
  "first",
  "second",
  "third",
  "last",
  "main",
  "primary",
  "secondary",
  "other",
  "thing",
  "stuff",
  "it",
  "yes",
  "no",
  "none",
  "nothing",
  "idk",
  "unknown",
  "something",
  "anything",
  "everything",
  "all",
  "any",
  "kind",
  "sort",
  "class",
  "category",
  "group",
  "set",
  "basic",
  "common",
  "special",
  "typical",
  "different",
  "same",
  "real",
  "true",
  "false",
  "positive",
  "negative",
  "full",
  "half",
  "part",
  "partial",
  "whole",
  "number",
  "amount",
  "quantity",
  "property",
  "parameter",
  "variable",
  "element",
  "component",
  "feature",
  "item",
  "unit",
  "measure",
  "measurement",
  "calculation",
  "result",
  "output",
  "input",
  "effect",
  "cause",
  "reason",
  "issue",
  "problem",
  "condition",
  "state",
  "mode",
  "level",
  "degree",
  "percent",
  "plus",
  "sl",
  "x",
]);

/**
 * Generic engineering words and very common everyday words. Typed alone they never partially match and are never
 * a single-word core key; a typo of one may only reach common answers (tier ≤ VAGUE_MAX_TIER) with 1 edit. They
 * still match an answer (or alias) that is exactly that word, so authors add bare-word aliases where one is a
 * legitimate answer ("truss" for "Truss bridge"). "asphalt" can never earn a deep cut like "Gilsonite".
 */
export const VAGUE_WORDS: ReadonlySet<string> = stemmedSet([
  // Common given names: typed alone they could mean anyone ("william" is not William Froude or William Arrol).
  // Eponyms (Francis turbine, Charles's law, the henry) are deliberately not listed.
  "william",
  "robert",
  "john",
  "james",
  "george",
  "joseph",
  "richard",
  "edward",
  "david",
  "michael",
  "peter",
  "frank",
  "frederick",
  "arthur",
  "albert",
  "alfred",
  "walter",
  "ellen",
  "emily",
  "elizabeth",
  "benjamin",
  "daniel",
  "samuel",
  "nicholas",
  "stephen",
  "gustave",
  "wilhelm",
  "heinrich",
  "johann",
  "jacques",
  "thomas",
  "louis",
  "asphalt",
  "concrete",
  "steel",
  "wood",
  "timber",
  "soil",
  "rock",
  "water",
  "air",
  "fluid",
  "flow",
  "force",
  "moment",
  "shear",
  "strain",
  "strength",
  "pressure",
  "head",
  "loss",
  "rate",
  "time",
  "cost",
  "price",
  "area",
  "volume",
  "length",
  "width",
  "depth",
  "height",
  "weight",
  "mass",
  "density",
  "speed",
  "velocity",
  "angle",
  "slope",
  "grade",
  "elevation",
  "distance",
  "station",
  "beam",
  "column",
  "wall",
  "slab",
  "pile",
  "bar",
  "rebar",
  "bolt",
  "weld",
  "plate",
  "pipe",
  "tube",
  "pump",
  "valve",
  "tank",
  "pond",
  "basin",
  "channel",
  "road",
  "street",
  "lane",
  "traffic",
  "vehicle",
  "truck",
  "bridge",
  "tower",
  "dam",
  "tunnel",
  "building",
  "structure",
  "frame",
  "truss",
  "member",
  "joint",
  "connection",
  "support",
  "foundation",
  "footing",
  "base",
  "cap",
  "deck",
  "crack",
  "cracking",
  "settlement",
  "design",
  "construction",
  "material",
  "mix",
  "cement",
  "aggregate",
  "sand",
  "gravel",
  "clay",
  "silt",
  "paint",
  "coating",
  "heat",
  "temperature",
  "work",
  "job",
  "site",
  "field",
  "office",
  "plan",
  "drawing",
  "report",
  "contract",
  "bid",
  "money",
  "interest",
  "rule",
  "code",
  "spec",
  "specification",
  "permit",
  "safety",
  "quality",
  "control",
  "check",
  "matrix",
  "vector",
  "function",
  "graph",
  "table",
  "data",
  "sum",
  "product",
  "series",
  "light",
  "open",
  "closed",
  "hot",
  "cold",
  "wet",
  "dry",
  "hard",
  "soft",
  "heavy",
  "plastic",
  "elastic",
  "rigid",
  "flexible",
  "fixed",
  "free",
  "pinned",
  "roller",
  "hinge",
  "impact",
  "dynamic",
  "static",
  "thermal",
  "chemical",
  "mechanical",
  "electrical",
  "physical",
  "natural",
  "artificial",
  "manual",
  "automatic",
  "direct",
  "indirect",
  "scale",
  "size",
  "shape",
  "form",
  "zone",
  "section",
  "profile",
  "case",
  "event",
  "storm",
  "flood",
  "drought",
  "treatment",
  "filter",
  "screen",
  "tape",
  "rod",
  "chain",
  "pole",
  "stake",
  "mark",
  "marker",
  "sign",
  "signal",
  "crane",
  "loader",
  "dozer",
  "shovel",
  "hammer",
  "drill",
  "saw",
  "nail",
  "screw",
  "glue",
  "meter",
  "gauge",
  "test",
  "method",
  "load",
  "system",
  "model",
  "analysis",
  "failure",
  "type",
  "theory",
  "law",
  "equation",
  "tension",
  "compression",
  "bending",
  "torsion",
  "yield",
  "modulus",
  "deflection",
  "buckling",
  "stability",
  "engineer",
  "engineering",
  "civil",
  "process",
  "schedule",
  "budget",
  "survey",
  "map",
  "sample",
  "probability",
  "average",
  "inspection",
  "lab",
  "laboratory",
  "mass",
  "fire",
  "door",
  "window",
  "house",
  "room",
  "light",
  "constant",
  "close",
  "great",
  "early",
  "late",
  "green",
  "black",
  "white",
  "red",
  "blue",
  "yellow",
  "brown",
  "gray",
  "grey",
  "river",
  "lake",
  "sea",
  "star",
  "next",
  "right",
  "left",
  "life",
  "love",
  "home",
  "city",
  "state",
  "country",
  "world",
]);

/** Highest tier a lone vague word can reach. */
export const VAGUE_MAX_TIER = 2;

/** Can a single word stand alone as a (core or partial) key? Exact full-key matches don't need this. */
/**
 * Real, different things whose names sit within typo distance of each other. Fuzzy matching never turns one into
 * the other ("parthenon" is not a misspelt "pantheon"). Normalized keys, both directions.
 */
const CONFUSABLE_PAIRS: readonly (readonly [string, string])[] = [
  ["parthenon", "pantheon"],
  ["stalactite", "stalagmite"],
];
const CONFUSABLE = new Set(CONFUSABLE_PAIRS.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));
/** Are these two keys different real things that only look like a typo of each other? */
export const confusable = (a: string, b: string): boolean => CONFUSABLE.has(`${a}|${b}`);

export function singleWordOk(w: string): boolean {
  return w.length >= 3 && !BANNED_WORDS.has(w) && !VAGUE_WORDS.has(w);
}

/** Is b exactly a with one pair of adjacent letters swapped? */
export function isTransposition(a: string, b: string): boolean {
  if (a.length !== b.length || a === b) return false;
  let i = 0;
  while (a[i] === b[i]) i++;
  return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}

/** Roman numerals treated like digits: never fuzz across them (Type I ≠ Type II). */
const ROMAN: ReadonlySet<string> = new Set(["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"]);
/** Token that "/" becomes. Kept as its own token so "b/t" can never fuzz into "bolt". */
export const SLASH = "sl";

export function stem(w: string): string {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && /(?:ches|shes|sses|xes|zes)$/.test(w)) return w.slice(0, -2);
  // Vowel-less words are acronyms (NRCS, HCMS): their final S is a letter, not a plural.
  if (w.length > 3 && w.endsWith("s") && !/(?:ss|us|is)$/.test(w) && /[aeiouy]/.test(w.slice(0, -1)))
    return w.slice(0, -1);
  return w;
}

/** Normalized, stemmed tokens with stopwords removed. */
export function tokens(input: unknown): string[] {
  let s = String(input ?? "")
    .normalize("NFKC")
    .toLowerCase();
  s = s.replace(GREEK_RE, (c) => ` ${GREEK[c] ?? ""} `);
  s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  s = s
    .replace(/(\d)[.,](\d)/g, "$1$2") // 0.45 → 045, 1,000 → 1000
    .replace(/['’‘`´]/g, "")
    .replace(/[/⁄∕]/g, ` ${SLASH} `)
    .replace(/&/g, " and ")
    .replace(/\+/g, " plus ")
    .replace(/%/g, " percent ")
    .replace(/#/g, " number ")
    .replace(/°/g, " degree ")
    .replace(/×/g, " x ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  if (!s) return [];
  const raw = s.split(" ").filter(Boolean);
  // "a" is kept as a designator after a label word ("Type A") and as a symbol beside a slash ("P/A", "A/F").
  const kept = raw.filter(
    (w, i) =>
      !STOPWORDS.has(w) ||
      (w === "a" && ((i > 0 && (LABEL_WORDS.has(raw[i - 1]!) || raw[i - 1] === SLASH)) || raw[i + 1] === SLASH)),
  );
  // A lone symbol like "A" (area) is all stopwords: keep it rather than lose the input.
  return (kept.length ? kept : raw).map(stem);
}

/**
 * Word root for matching word endings: welded / welding / weld → "weld", tipped / tipping → "tip",
 * graded / grading / grade → "grad". Only -ing and -ed (and a final e) are stripped; -ion/-ive are not
 * ("position" is not "positive"). Short or digit words are returned unchanged.
 */
export function root(w: string): string {
  if (w.length < 4 || /\d/.test(w)) return w;
  let b = w;
  if (b.length >= 6 && b.endsWith("ing")) b = b.slice(0, -3);
  else if (b.length >= 5 && b.endsWith("ed")) b = b.slice(0, -2);
  let undoubled = false;
  if (b !== w && /([b-df-hj-np-tv-z])\1$/.test(b) && !/(?:ss|ll|ff|zz)$/.test(b)) {
    b = b.slice(0, -1);
    undoubled = true;
  }
  if (b.length >= 5 && b.endsWith("e")) b = b.slice(0, -1);
  return b.length >= 4 || (undoubled && b.length === 3) ? b : w;
}

/** Digits, roman numerals, single-letter designators and slashes, in order. Fuzzy matching requires equal signatures. */
export function signature(toks: readonly string[]): string {
  const out: string[] = [];
  for (const t of toks) {
    if (/\d/.test(t)) out.push(t.replace(/\D/g, ""));
    else if (ROMAN.has(t)) out.push(t);
    else if (t === SLASH) out.push("/");
    else if (t.length === 1) out.push(t); // letter designators: Type A ≠ Type B, P-delta ≠ B-delta
  }
  return out.join(".");
}

export const isRoman = (t: string): boolean => ROMAN.has(t);

export interface KeyInfo {
  tokens: string[];
  coreTokens: string[];
  full: string;
  /** Full key minus generic category words; "" when that leaves nothing or changes nothing. */
  core: string;
  sig: string;
}

export function keyInfo(text: unknown, core: ReadonlySet<string> = CORE_WORDS): KeyInfo {
  const t = tokens(text);
  const ct = t.filter((w) => !core.has(w));
  const full = t.join("");
  const coreJoined = ct.join("");
  return {
    tokens: t,
    coreTokens: ct,
    full,
    core: coreJoined && coreJoined !== full ? coreJoined : "",
    sig: signature(t),
  };
}

/** Allowed edit distance for a key of length n (letters/digits after normalization). */
export function tolerance(n: number): number {
  if (n <= 3) return 0;
  if (n <= 7) return 1;
  if (n <= 10) return 2;
  if (n <= 14) return 3;
  return 4;
}

/** Optimal string alignment distance (adjacent swap = 1 edit), with early exit above max. */
export function osa(a: string, b: string, max: number): number {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > max) return max + 1;
  let p2: number[] = [];
  let p1: number[] = Array.from({ length: lb + 1 }, (_, j) => j);
  for (let i = 1; i <= la; i++) {
    const cur: number[] = [i];
    let rowMin = i;
    for (let j = 1; j <= lb; j++) {
      const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
      let v = Math.min(p1[j]! + 1, cur[j - 1]! + 1, p1[j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2]! + 1);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    p2 = p1;
    p1 = cur;
  }
  return p1[lb]!;
}
