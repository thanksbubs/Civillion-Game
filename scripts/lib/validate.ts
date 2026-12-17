/**
 * Content validation: structure, duplicates, empty tiers, alias collisions, self-matching, near-duplicate prompts.
 * Pure function over parsed files so tests can call it directly.
 */
import type { Prompt, TopicFile } from "../../src/engine/types.ts";
import { compilePrompt, match } from "../../src/engine/match.ts";
import { keyInfo } from "../../src/engine/normalize.ts";
import { TopicFileSchema } from "./schema.ts";

export const MIN_ANSWERS = 15;
export const TARGET_MIN = 25;
export const TARGET_MAX = 60;
export const MAX_NAME_WORDS = 5;
export const MAX_ALIAS_WORDS = 6;
export const NEAR_DUP_OVERLAP = 0.5;

export interface Issue {
  level: "error" | "warning";
  where: string;
  msg: string;
}

const wordCount = (s: string) => s.trim().split(/\s+/).length;

export function validateFiles(files: { file: string; raw: unknown; parseError?: string }[]): {
  issues: Issue[];
  prompts: Prompt[];
} {
  const issues: Issue[] = [];
  const err = (where: string, msg: string) => issues.push({ level: "error", where, msg });
  const warn = (where: string, msg: string) => issues.push({ level: "warning", where, msg });
  const prompts: Prompt[] = [];
  const topicsSeen = new Set<string>();

  for (const f of files) {
    const name = f.file.split("/").pop()!;
    if (f.parseError) {
      err(name, `invalid JSON: ${f.parseError}`);
      continue;
    }
    const parsed = TopicFileSchema.safeParse(f.raw);
    if (!parsed.success) {
      for (const i of parsed.error.issues.slice(0, 25)) err(name, `${i.path.join(".")}: ${i.message}`);
      continue;
    }
    const tf = parsed.data as TopicFile;
    if (name !== `${tf.topic}.json`) err(name, `file name must be ${tf.topic}.json`);
    if (topicsSeen.has(tf.topic)) err(name, `topic ${tf.topic} appears in two files`);
    topicsSeen.add(tf.topic);
    for (const p of tf.prompts) {
      if (p.topic !== tf.topic) err(p.id, `topic ${p.topic} does not match file topic ${tf.topic}`);
      prompts.push(p);
    }
  }

  const ids = new Map<string, number>();
  const texts = new Map<string, string>();
  const nameKeySets: { id: string; keys: Set<string> }[] = [];

  for (const p of prompts) {
    const where = p.id;
    ids.set(p.id, (ids.get(p.id) ?? 0) + 1);
    const tk = keyInfo(p.text).full;
    if (texts.has(tk)) err(where, `duplicate prompt text (same as ${texts.get(tk)})`);
    else texts.set(tk, p.id);
    if (p.retiredOn && p.retiredOn <= p.addedOn) err(where, "retiredOn must be after addedOn");

    // Size and tiers
    if (p.answers.length < MIN_ANSWERS) err(where, `only ${p.answers.length} answers (min ${MIN_ANSWERS})`);
    else if (p.answers.length < TARGET_MIN)
      warn(where, `${p.answers.length} answers (target ${TARGET_MIN}–${TARGET_MAX})`);
    for (let t = 0; t <= 5; t++) if (!p.answers.some((a) => a.tier === t)) err(where, `tier ${t} is empty`);

    // Names, aliases, keys
    const owner = new Map<string, string>();
    for (const a of p.answers) {
      if (wordCount(a.name) > MAX_NAME_WORDS) err(where, `"${a.name}" is longer than ${MAX_NAME_WORDS} words`);
      const forms = [a.name, ...(a.aliases ?? [])];
      const own = new Set<string>();
      for (const form of forms) {
        if (form !== a.name && wordCount(form) > MAX_ALIAS_WORDS)
          warn(where, `alias "${form}" is longer than ${MAX_ALIAS_WORDS} words`);
        const k = keyInfo(form).full;
        if (!k) {
          err(where, `"${form}" normalizes to nothing`);
          continue;
        }
        if (own.has(k) && form !== a.name)
          warn(where, `"${a.name}": alias "${form}" is redundant (same key as another form)`);
        own.add(k);
        const prev = owner.get(k);
        if (prev && prev !== a.name) err(where, `alias collision: "${form}" (${a.name}) and ${prev} share key "${k}"`);
        else owner.set(k, a.name);
      }
    }
    // Every name and alias must match its own answer.
    const cp = compilePrompt(p);
    for (const a of cp.answers) {
      const src = p.answers[a.i]!;
      for (const form of [src.name, ...(src.aliases ?? [])]) {
        const r = match(cp, form);
        if (r.kind !== "match" || r.answer.i !== a.i) {
          const got = r.kind === "match" ? `"${r.answer.name}"` : r.kind;
          err(where, `"${form}" should match "${src.name}" but got ${got}`);
        }
      }
    }
    nameKeySets.push({ id: p.id, keys: new Set(p.answers.map((a) => keyInfo(a.name).full)) });
  }
  for (const [id, n] of ids) if (n > 1) err(id, `duplicate prompt id (${n}×)`);

  // Near-duplicate prompts: most answers shared.
  for (let i = 0; i < nameKeySets.length; i++)
    for (let j = i + 1; j < nameKeySets.length; j++) {
      const a = nameKeySets[i]!;
      const b = nameKeySets[j]!;
      let shared = 0;
      for (const k of a.keys) if (b.keys.has(k)) shared++;
      const ratio = shared / Math.min(a.keys.size, b.keys.size);
      if (ratio > NEAR_DUP_OVERLAP)
        err(a.id, `near-duplicate of ${b.id}: ${shared} shared answers (${Math.round(ratio * 100)}%)`);
    }

  return { issues, prompts };
}
