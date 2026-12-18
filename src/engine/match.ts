/**
 * Answer matching. Forgiving for real answers, strict against junk.
 * Ladder: exact (full key) → core key → fuzzy (typos) → partial (some words). Ties go to the lower tier.
 * See CLAUDE.md "Matching rules".
 */
import type { Prompt, Tier } from "./types.ts";
import {
  BANNED_WORDS,
  SLASH,
  VAGUE_WORDS,
  VAGUE_MAX_TIER,
  confusable,
  isRoman,
  isTransposition,
  keyInfo,
  osa,
  promptCoreWords,
  root,
  singleWordOk,
  tolerance,
} from "./normalize.ts";

export interface Key {
  k: string;
  sig: string;
  kind: "full" | "core";
  /** The key built from word roots (welded → weld), for matching word endings. */
  r: string;
  /** Number of words in the key. */
  n: number;
  /** The key's words. */
  w: readonly string[];
}

const rootKey = (toks: readonly string[]) => toks.map(root).join("");

export interface CompiledAnswer {
  /** Index in the authored answers array (stable id within a prompt). */
  i: number;
  name: string;
  tier: Tier;
  note?: string;
  keys: Key[];
  /** Word lists used for partial matching (core words removed when that leaves something). */
  toks: string[][];
  /** Full word lists of names whose core words could not be a key; compared with everything the player typed. */
  ftoks: string[][];
}

export interface CompiledPrompt {
  id: string;
  text: string;
  answers: CompiledAnswer[];
  /** Category words for this prompt (global list + the prompt's own words), dropped for core keys. */
  coreWords: ReadonlySet<string>;
}

export type MatchResult =
  | { kind: "match"; answer: CompiledAnswer; via: "exact" | "core" | "fuzzy" | "partial" }
  | { kind: "duplicate"; answer: CompiledAnswer }
  | { kind: "vague" }
  | { kind: "none" }
  | { kind: "empty" };

/** May these core tokens be a key? A single word must pass the vague-word rules. */
export function coreKeyOk(toks: readonly string[]): boolean {
  if (toks.length !== 1) return toks.length > 0;
  return singleWordOk(toks[0]!);
}

export function compilePrompt(p: Pick<Prompt, "id" | "text" | "answers">): CompiledPrompt {
  const coreWords = promptCoreWords(p.text);
  type Draft = {
    a: CompiledAnswer;
    full: Map<string, string>;
    core: Map<string, string>;
    roots: Map<string, [string, number, string[]]>;
  };
  const drafts: Draft[] = p.answers.map((ans, i) => {
    const names = [ans.name, ...(ans.aliases ?? [])];
    const full = new Map<string, string>();
    const core = new Map<string, string>();
    const roots = new Map<string, [string, number, string[]]>();
    const toks: string[][] = [];
    const ftoks: string[][] = [];
    const seen = new Set<string>();
    for (const n of names) {
      const ki = keyInfo(n, coreWords);
      if (!ki.full) continue;
      full.set(ki.full, ki.sig);
      roots.set(ki.full, [rootKey(ki.tokens), ki.tokens.length, ki.tokens]);
      if (ki.core && coreKeyOk(ki.coreTokens)) {
        core.set(ki.core, ki.sig);
        roots.set(ki.core, [rootKey(ki.coreTokens), ki.coreTokens.length, ki.coreTokens]);
      }
      // Partial matching uses the core words only when they could be a key themselves: "Bid schedule" (prompt word
      // "bid" removed) must not turn every "… schedule" into a hit.
      const asFull = ki.coreTokens.length > 0 && !coreKeyOk(ki.coreTokens);
      const w = asFull ? ki.tokens : ki.coreTokens.length ? ki.coreTokens : ki.tokens;
      const sig = (asFull ? "f:" : "c:") + w.join(" ");
      if (!seen.has(sig)) {
        seen.add(sig);
        (asFull ? ftoks : toks).push(w);
      }
    }
    const a: CompiledAnswer = { i, name: ans.name, tier: ans.tier, keys: [], toks, ftoks };
    if (ans.note) a.note = ans.note;
    return { a, full, core, roots };
  });

  // A core key is only kept if exactly one answer produces it and no answer has it as a full key.
  const fullOwners = new Map<string, number>();
  const coreOwners = new Map<string, number>();
  for (const d of drafts) {
    for (const k of d.full.keys()) fullOwners.set(k, (fullOwners.get(k) ?? 0) + 1);
    for (const k of d.core.keys()) coreOwners.set(k, (coreOwners.get(k) ?? 0) + 1);
  }
  for (const d of drafts) {
    for (const [k, sig] of d.full)
      d.a.keys.push({ k, sig, kind: "full", r: d.roots.get(k)![0], n: d.roots.get(k)![1], w: d.roots.get(k)![2] });
    for (const [k, sig] of d.core)
      if (!fullOwners.has(k) && coreOwners.get(k) === 1 && !d.full.has(k))
        d.a.keys.push({ k, sig, kind: "core", r: d.roots.get(k)![0], n: d.roots.get(k)![1], w: d.roots.get(k)![2] });
  }
  return { id: p.id, text: p.text, answers: drafts.map((d) => d.a), coreWords };
}

const better = (a: CompiledAnswer, b: CompiledAnswer | null) =>
  !b || a.tier < b.tier || (a.tier === b.tier && a.i < b.i);

/**
 * Does a typed word x match an answer word y? Equal; x a clear prefix of y (≥5 letters, ≥75% of y); or a typo
 * (1 edit for ≥6 letters, 2 for ≥10; same first letter, and same first two letters up to 7 letters or for 2 edits). Never across
 * different digits, roman numerals or slashes. Deliberately stricter than whole-key fuzzy matching: single
 * words are where common English collides with jargon ("game"/"gate", "case"/"cast").
 */
export function wordEq(x: string, y: string, roots = true, prefix = true): boolean {
  if (x === y) return true;
  if (x === SLASH || y === SLASH || isRoman(x) || isRoman(y)) return false;
  if (roots) {
    const rx = root(x);
    if (rx.length >= 4 && rx === root(y)) return true;
  }
  if (x.replace(/\D/g, "") !== y.replace(/\D/g, "")) return false;
  if (prefix && x.length >= 5 && y.startsWith(x) && x.length / y.length >= 0.75) return true;
  const n = Math.min(x.length, y.length);
  const t = n >= 10 ? 2 : n >= 6 ? 1 : 0;
  if (!t || x[0] !== y[0] || (n <= 7 && x[1] !== y[1])) return false;
  const d = osa(x, y, t);
  return d <= t && (d <= 1 || x[1] === y[1]);
}

const hasDigit = (w: string): boolean => /\d/.test(w);

/** Same number of words (2+): each pair must be the same word, a different ending of it, or a typo of it. */
function wordsAlike(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length || a.length < 2) return true;
  return a.every((x, i) => {
    const y = b[i]!;
    if (x === y) return true;
    // One slip anywhere in a word of 4+ letters, its first letter included ("sydney pera house", "frp ebar").
    if (Math.min(x.length, y.length) >= 4 && !hasDigit(x + y) && osa(x, y, 1) <= 1) return true;
    if (x[0] !== y[0]) return false;
    // word endings: "welded"/"weld", "bracing"/"brace"
    if (root(x) === root(y) || (Math.min(x.length, y.length) >= 3 && (x.startsWith(y) || y.startsWith(x)))) return true;
    // up to half the letters of a word may differ (endings), but not a whole different word
    const t = Math.max(1, Math.ceil(Math.max(x.length, y.length) / 2) - 1);
    return osa(x, y, t) <= t;
  });
}

/** Same word count, each typed word at most one slip from its own word (words of 4+ letters for a slip). */
function slipsPerWord(a: readonly string[], b: readonly string[]): boolean {
  return (
    a.length === b.length &&
    a.every((x, i) => x === b[i] || (Math.min(x.length, b[i]!.length) >= 4 && osa(x, b[i]!, 1) <= 1))
  );
}

/**
 * How well typed words fit one answer's words: 0 = no fit.
 * Typed words that are part of the name ("venturi" → "Venturi flume") score used/len; a full name buried in
 * extra typed words ("parshall flume device") scores 0.25 + 0.5 × name/typed.
 */
export function partialScore(iw: readonly string[], aw: readonly string[], roots = true): number {
  let used = new Set<number>();
  let ok = true;
  for (const x of iw) {
    const j = aw.findIndex((y, k) => !used.has(k) && wordEq(x, y, roots));
    if (j < 0) {
      ok = false;
      break;
    }
    used.add(j);
  }
  if (ok && used.size / aw.length >= 0.5) return used.size / aw.length;
  used = new Set<number>();
  ok = true;
  // A whole name buried in extra words: its words must be typed in full ("moment of inertia" holds no "momentum").
  for (const y of aw) {
    const j = iw.findIndex((x, k) => !used.has(k) && wordEq(x, y, roots, false));
    if (j < 0) {
      ok = false;
      break;
    }
    used.add(j);
  }
  if (ok && aw.length / iw.length >= 0.5) return 0.25 + 0.5 * (aw.length / iw.length);
  return 0;
}

function finish(
  answer: CompiledAnswer,
  via: "exact" | "core" | "fuzzy" | "partial",
  used?: ReadonlySet<number>,
): MatchResult {
  return used?.has(answer.i) ? { kind: "duplicate", answer } : { kind: "match", answer, via };
}

/**
 * Match a player's input against a prompt.
 * @param used answer indices already used (this round or this party prompt) → "duplicate"
 */
export function match(cp: CompiledPrompt, input: string, used?: ReadonlySet<number>): MatchResult {
  const ki = keyInfo(input, cp.coreWords);
  if (!ki.full) return { kind: "empty" };
  const iw = ki.coreTokens.length ? ki.coreTokens : ki.tokens;
  // The player typed a single word: the strict single-word rules apply. ("white cement" is not lone.)
  const lone = ki.tokens.length === 1 ? ki.tokens[0]! : null;
  const loneBanned = lone !== null && (lone.length < 3 || BANNED_WORDS.has(lone));
  const loneVague = lone !== null && VAGUE_WORDS.has(lone);
  const cands = ki.core && !(ki.coreTokens.length === 1 && loneBanned) ? [ki.full, ki.core] : [ki.full];

  // 1. Exact full key, then core key. Prefer a full-key hit, then the lower tier.
  let exact: CompiledAnswer | null = null;
  let exactKind: "full" | "core" = "core";
  for (const a of cp.answers)
    for (const key of a.keys) {
      if (!cands.includes(key.k)) continue;
      const kind = key.kind === "full" && key.k === ki.full ? "full" : "core";
      if (!exact || (kind === "full" && exactKind === "core") || (kind === exactKind && better(a, exact))) {
        exact = a;
        exactKind = kind;
      }
    }
  if (exact) return finish(exact, exactKind === "full" ? "exact" : "core", used);

  // Only category words ("buckling" for "Name a buckling limit state", "test", "method"): too vague.
  if (!ki.coreTokens.length) return { kind: "vague" };

  // 2a. The same words with different endings ("pipe burst" → Pipe bursting, "tipped" → Tipping).
  if (!loneBanned) {
    const rs = [rootKey(ki.tokens), rootKey(ki.coreTokens)].filter((r) => r.length >= 3);
    let best: CompiledAnswer | null = null;
    for (const a of cp.answers) {
      if (loneVague && a.tier > VAGUE_MAX_TIER) continue;
      for (const key of a.keys) {
        // A single typed word only reaches a one-word name or alias ("tipped" → Tipping, not "light" → the core
        // word of "Temporary lighting").
        if (lone !== null && (key.n !== 1 || key.kind !== "full")) continue;
        if (key.sig === ki.sig && rs.includes(key.r) && better(a, best)) best = a;
      }
    }
    if (best) return finish(best, "fuzzy", used);
  }

  // 2. Typos in a whole key. Same digits / roman numerals / slashes required; first letter must match.
  const slashed = ki.tokens.includes(SLASH);
  if (!loneBanned) {
    let best: CompiledAnswer | null = null;
    let bd = 99;
    for (const a of cp.answers) {
      if (loneVague && a.tier > VAGUE_MAX_TIER) continue;
      for (const key of a.keys)
        for (const c of cands) {
          if (ki.sig !== key.sig) continue;
          // No typos in formulas or ratios: one letter is a different quantity ("PL/EI" is not "PL/AE").
          if (slashed) continue;
          const k = key.k;
          if (confusable(c, k)) continue;
          const n = Math.min(c.length, k.length);
          const t = loneVague ? Math.min(1, tolerance(n)) : tolerance(n);
          if (!t || c[0] !== k[0]) continue;
          // 4–5 letter keys: only a swapped pair of letters. A one-letter change there is usually a different
          // real word ("game"/"gage", "code"/"core", "pipe"/"pile"), which the common-word sweep caught.
          if (n <= 5 && !isTransposition(c, k)) continue;
          // Up to 7 letters the second letter must match too ("teacher" is not "Thacher").
          if (n <= 7 && c[1] !== k[1] && !isTransposition(c, k)) continue;
          const d = osa(c, k, t);
          if (d > t) continue;
          // A typo fixes letters, not words: "expansion bolt" is not "expansion joint".
          const cw = c === ki.full ? ki.tokens : ki.coreTokens;
          if (!wordsAlike(cw, key.w)) continue;
          // Two or more slips: the first two letters must agree, unless the key has several words and each typed
          // word is within one slip of its own ("cnstant percetage loss").
          if (d >= 2 && c.slice(0, 2) !== k.slice(0, 2) && !(cw.length >= 2 && slipsPerWord(cw, key.w))) continue;
          if (d < bd || (d === bd && better(a, best))) {
            bd = d;
            best = a;
          }
        }
    }
    if (best) return finish(best, "fuzzy", used);
  }

  // 3. Part of a name, or a name plus extra words.
  if (ki.full.length < 4) return { kind: "none" };
  const hits: { a: CompiledAnswer; sc: number }[] = [];
  let related = false;
  const iNum = iw.filter(hasDigit);
  const coreLone = lone === null && iw.length === 1 ? iw[0]! : null;
  const coreLoneOk = coreLone === null || (coreLone.length >= 5 && singleWordOk(coreLone));
  let touched = 0; // answers containing the lone typed word at all, even below the partial threshold
  for (const a of cp.answers) {
    if (lone !== null && [...a.toks, ...a.ftoks].some((aw) => aw.some((y) => wordEq(lone, y, false)))) touched++;
    // Numbers must agree across the answer's name and aliases: "ACI 302" is not part of "ACI 318" (alias "ACI"),
    // though "ACI 318-19" is.
    if (iNum.length) {
      const aNum = [...a.toks, ...a.ftoks].flatMap((aw) => aw.filter(hasDigit));
      if (aNum.length && !iNum.some((x) => aNum.includes(x))) continue;
    }
    let sc = 0;
    // Word endings only count when several words are typed: a lone "place" is not "Hot weather placing".
    // Typed words that come down to one after the prompt's own words go ("stop sign" → "stop") meet the
    // lone-word rules too, so "stop sign" is not part of "Stop ahead".
    if (coreLoneOk) for (const aw of a.toks) sc = Math.max(sc, partialScore(iw, aw, lone === null));
    for (const aw of a.ftoks) sc = Math.max(sc, partialScore(ki.tokens, aw, lone === null));
    if (sc <= 0) continue;
    related = true;
    // A lone word only partially matches if it is distinctive: 5+ letters, not vague or banned.
    const loneOk = lone === null || (lone.length >= 5 && !loneBanned && !loneVague);
    if (loneOk) hits.push({ a, sc });
  }
  if (touched >= 3) return { kind: "vague" };
  if (!hits.length) return related || touched ? { kind: "vague" } : { kind: "none" };
  hits.sort((x, y) => y.sc - x.sc || x.a.tier - y.a.tier || x.a.i - y.a.i);
  const top = hits[0]!.sc;
  const near = hits.filter((h) => h.sc >= top - 1e-9);
  if ((hits.length >= 3 && top < 0.75) || near.length > 2) return { kind: "vague" };
  return finish(near[0]!.a, "partial", used);
}

/** Answers not yet said: the rarest n, then the most common n, never the same answer in both lists. */
export function leftovers(
  cp: CompiledPrompt,
  used: ReadonlySet<number>,
  n = 5,
): { rare: CompiledAnswer[]; common: CompiledAnswer[]; total: number } {
  const left = cp.answers.filter((a) => !used.has(a.i));
  const rare = left
    .slice()
    .sort((a, b) => b.tier - a.tier || a.i - b.i)
    .slice(0, n);
  const picked = new Set(rare.map((a) => a.i));
  const common = left
    .filter((a) => !picked.has(a.i))
    .sort((a, b) => a.tier - b.tier || a.i - b.i)
    .slice(0, n);
  return { rare, common, total: left.length };
}

/** Answers sorted rarest-first, for the review screen. */
export function byRarity(cp: CompiledPrompt): CompiledAnswer[] {
  return cp.answers.slice().sort((a, b) => b.tier - a.tier || a.name.localeCompare(b.name));
}
