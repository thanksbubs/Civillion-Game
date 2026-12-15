/** Load content files from disk (Node only). */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Prompt, PromptMeta, TopicFile } from "../../src/engine/types.ts";

export const ROOT = resolve(import.meta.dirname, "../..");
export const TOPICS_DIR = join(ROOT, "content/topics");

export interface LoadedFile {
  file: string;
  raw: unknown;
  parseError?: string;
}

export function readTopicFiles(dir = TOPICS_DIR): LoadedFile[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => {
      const file = join(dir, f);
      try {
        return { file, raw: JSON.parse(readFileSync(file, "utf8")) };
      } catch (e) {
        return { file, raw: null, parseError: (e as Error).message };
      }
    });
}

/** All prompts (assumes the files are valid; run the validator first). */
export function loadPrompts(dir = TOPICS_DIR): Prompt[] {
  return readTopicFiles(dir).flatMap((f) => (f.raw as TopicFile | null)?.prompts ?? []);
}

export function toMeta(p: Prompt): PromptMeta {
  const { answers, ...rest } = p;
  return { ...rest, answerCount: answers.length };
}
