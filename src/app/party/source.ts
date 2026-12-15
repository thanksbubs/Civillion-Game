/** Prompts for party games: any live prompt in the chosen topics, favouring ones with lots of answers. */
import { dateKey } from "../../engine/dates.ts";
import type { PromptMeta, TopicId } from "../../engine/types.ts";
import { PROMPT_INDEX } from "../lib/content.ts";
import type { PromptSource } from "./controller.ts";

/** Party needs room for many turns per prompt. */
export const PARTY_MIN_ANSWERS = 20;

export function partyPool(topics: readonly TopicId[], today = dateKey()): PromptMeta[] {
  const live = PROMPT_INDEX.filter(
    (p) => p.addedOn <= today && (!p.retiredOn || today < p.retiredOn) && (!topics.length || topics.includes(p.topic)),
  );
  const big = live.filter((p) => p.answerCount >= PARTY_MIN_ANSWERS);
  return big.length ? big : live;
}

export function contentSource(rand: () => number = Math.random): PromptSource {
  return {
    async next(topics, used) {
      const pool = partyPool(topics);
      if (!pool.length) throw new Error("No prompts for these topics");
      const fresh = pool.filter((p) => !used.includes(p.id));
      const from = fresh.length ? fresh : pool;
      return from[Math.floor(rand() * from.length)]!.id;
    },
    async answerCount(id) {
      return PROMPT_INDEX.find((p) => p.id === id)?.answerCount ?? Infinity;
    },
  };
}
