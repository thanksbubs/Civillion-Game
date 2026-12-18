/**
 * Content access. The prompt index (no answers) ships in the main bundle; answers live in per-topic bundles
 * under /content/<topic>.json that load on demand (and are precached for offline practice).
 */
import indexJson from "../../generated/prompt-index.json";
import milestonesJson from "../../../content/milestones.json";
import { compilePrompt, type CompiledPrompt } from "../../engine/match.ts";
import { createScheduler, type Scheduler } from "../../engine/schedule.ts";
import type { Milestone } from "../../engine/scoring.ts";
import type { Prompt, PromptMeta, TopicFile, TopicId } from "../../engine/types.ts";
import { DAILY_EPOCH } from "./config.ts";

export const PROMPT_INDEX = indexJson as PromptMeta[];
export const MILESTONES = (milestonesJson as { milestones: Milestone[] }).milestones;
const META = new Map(PROMPT_INDEX.map((p) => [p.id, p]));
export const promptMeta = (id: string): PromptMeta | undefined => META.get(id);
export const topicsWithContent = (): TopicId[] => [...new Set(PROMPT_INDEX.map((p) => p.topic))];

const topicCache = new Map<TopicId, Promise<TopicFile>>();
export function loadTopic(topic: TopicId): Promise<TopicFile> {
  let p = topicCache.get(topic);
  if (!p) {
    // The single-file demo build carries every topic inline (see scripts/inline-demo.ts).
    const inline = (globalThis as { __CIVILLION_CONTENT__?: Partial<Record<TopicId, TopicFile>> })
      .__CIVILLION_CONTENT__?.[topic];
    p = inline
      ? Promise.resolve(inline)
      : fetch(`${import.meta.env.BASE_URL}content/${topic}.json`).then((r) => {
          if (!r.ok) throw new Error(`Couldn't load ${topic} (${r.status})`);
          return r.json() as Promise<TopicFile>;
        });
    p.catch(() => topicCache.delete(topic));
    topicCache.set(topic, p);
  }
  return p;
}

export async function loadPrompts(ids: readonly string[]): Promise<Prompt[]> {
  const topics = [...new Set(ids.map((id) => META.get(id)?.topic).filter(Boolean))] as TopicId[];
  const files = await Promise.all(topics.map(loadTopic));
  const all = new Map(files.flatMap((f) => f.prompts).map((p) => [p.id, p]));
  return ids.map((id) => {
    const p = all.get(id);
    if (!p) throw new Error(`Prompt ${id} not found`);
    return p;
  });
}

const compiledCache = new Map<string, CompiledPrompt>();
export function compiled(p: Prompt): CompiledPrompt {
  let c = compiledCache.get(p.id);
  if (!c) {
    c = compilePrompt(p);
    compiledCache.set(p.id, c);
  }
  return c;
}

let scheduler: Scheduler | null = null;
export function dailyPromptMetas(dateKey: string): PromptMeta[] {
  scheduler ??= createScheduler(PROMPT_INDEX, { epoch: DAILY_EPOCH });
  return scheduler.day(dateKey);
}
