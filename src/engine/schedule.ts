/**
 * Deterministic daily schedule: a pure function of (date key, prompt index, epoch).
 * Walks day by day from the epoch so the 30-day no-repeat window and topic balance hold.
 * Uses only prompt metadata (no answers), so the client can compute it without spoiling the daily.
 */
import type { Difficulty, PromptMeta, TopicId } from "./types.ts";
import { addDays, daysBetween } from "./dates.ts";
import { fnv1a, seeded, shuffle } from "./rng.ts";

export interface ScheduleOptions {
  epoch: string;
  perDay?: number;
  noRepeatDays?: number;
  /** Difficulty slots for a day, easy to hard. */
  mix?: readonly Difficulty[];
}

export const DEFAULT_MIX: readonly Difficulty[] = ["intro", "intro", "fe", "fe", "fe", "fe", "practitioner"];
export const DIFFICULTY_RANK: Record<Difficulty, number> = { intro: 0, fe: 1, practitioner: 2 };

const eligibleOn = (p: PromptMeta, key: string) => p.addedOn <= key && (!p.retiredOn || key < p.retiredOn);

export interface Scheduler {
  /** Prompt ids for the day, easy to hard. Empty before the epoch. */
  day(key: string): PromptMeta[];
}

export function createScheduler(index: readonly PromptMeta[], opts: ScheduleOptions): Scheduler {
  const perDay = opts.perDay ?? 7;
  const window = opts.noRepeatDays ?? 30;
  const mix = opts.mix ?? DEFAULT_MIX;
  // Stable base order, independent of file order.
  const all = index.slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const days: PromptMeta[][] = [];
  const lastUsed = new Map<string, number>();
  const topicCount = new Map<TopicId, number>();

  function compute(d: number): PromptMeta[] {
    const key = addDays(opts.epoch, d);
    const rng = seeded(`civillion:daily:${key}`);
    const fresh = (p: PromptMeta) => {
      const last = lastUsed.get(p.id);
      return last === undefined || d - last > window;
    };
    const pool = all.filter((p) => eligibleOn(p, key) && fresh(p));
    const byTopic = new Map<TopicId, PromptMeta[]>();
    for (const p of pool) (byTopic.get(p.topic) ?? byTopic.set(p.topic, []).get(p.topic)!).push(p);

    const tieBreak = new Map([...byTopic.keys()].map((t) => [t, fnv1a(`${key}:${t}`)]));
    const balanceOrder = (ts: TopicId[]) =>
      ts.sort((a, b) => (topicCount.get(a) ?? 0) - (topicCount.get(b) ?? 0) || tieBreak.get(a)! - tieBreak.get(b)!);
    const pickFrom = (cands: PromptMeta[]) => {
      // least recently used first (never used first), seeded tiebreak
      const order = shuffle(cands, rng);
      order.sort((a, b) => (lastUsed.get(a.id) ?? -1e9) - (lastUsed.get(b.id) ?? -1e9));
      return order[0]!;
    };
    const picks: PromptMeta[] = [];
    const usedTopics = new Set<TopicId>();

    // 1. Each difficulty slot (scarcest difficulty first) goes to the least-used topic that still has a fresh
    //    prompt of that difficulty. Topics never repeat within a day.
    const freshCount = (diff: Difficulty) => pool.filter((p) => p.difficulty === diff).length;
    const slots = mix.slice(0, perDay).sort((a, b) => freshCount(a) - freshCount(b));
    const unfilled: Difficulty[] = [];
    for (const diff of slots) {
      const ts = balanceOrder(
        [...byTopic.keys()].filter((t) => !usedTopics.has(t) && byTopic.get(t)!.some((p) => p.difficulty === diff)),
      );
      const t = ts[0];
      if (!t) {
        unfilled.push(diff);
        continue;
      }
      picks.push(pickFrom(byTopic.get(t)!.filter((p) => p.difficulty === diff)));
      usedTopics.add(t);
    }
    // 2. Slots no topic could fill at their difficulty: any fresh prompt from an unused topic.
    for (let i = 0; i < unfilled.length; i++) {
      const t = balanceOrder([...byTopic.keys()].filter((x) => !usedTopics.has(x)))[0];
      if (!t) break;
      picks.push(pickFrom(byTopic.get(t)!));
      usedTopics.add(t);
    }
    // 3. Bank too small for the no-repeat window: reuse the least recently used eligible prompts,
    //    preferring topics not yet used today. (Never triggers once the bank holds ≥ 7 × 31 prompts.)
    if (picks.length < perDay) {
      const rest = all.filter((p) => eligibleOn(p, key) && !picks.includes(p));
      const ranked = shuffle(rest, rng).sort(
        (a, b) =>
          Number(usedTopics.has(a.topic)) - Number(usedTopics.has(b.topic)) ||
          (lastUsed.get(a.id) ?? -1e9) - (lastUsed.get(b.id) ?? -1e9),
      );
      for (const p of ranked) {
        if (picks.length >= perDay) break;
        if (
          picks.some((q) => q.topic === p.topic) &&
          ranked.some((q) => !picks.includes(q) && !usedTopics.has(q.topic))
        )
          continue;
        picks.push(p);
        usedTopics.add(p.topic);
      }
      for (const p of ranked) {
        if (picks.length >= perDay) break;
        if (!picks.includes(p)) picks.push(p);
      }
    }

    for (const p of picks) {
      lastUsed.set(p.id, d);
      topicCount.set(p.topic, (topicCount.get(p.topic) ?? 0) + 1);
    }
    const order = new Map(picks.map((p) => [p.id, fnv1a(`${key}:order:${p.id}`)]));
    return picks.sort(
      (a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty] || order.get(a.id)! - order.get(b.id)!,
    );
  }

  return {
    day(key: string): PromptMeta[] {
      const n = daysBetween(opts.epoch, key);
      if (n < 0) return [];
      while (days.length <= n) days.push(compute(days.length));
      return days[n]!.slice();
    },
  };
}

/** Fingerprint of the prompt index, so callers can cache schedulers per content version. */
export const indexFingerprint = (index: readonly PromptMeta[]): string =>
  fnv1a(
    index
      .map((p) => `${p.id}|${p.topic}|${p.difficulty}|${p.addedOn}|${p.retiredOn ?? ""}`)
      .sort()
      .join(","),
  ).toString(36);

/** Practice: spread the round over the chosen topics, avoiding recently seen prompts. */
export function pickPracticeRound(
  index: readonly PromptMeta[],
  topics: readonly TopicId[],
  count: number,
  rng: () => number,
  recent: ReadonlySet<string> = new Set(),
): PromptMeta[] {
  const live = index.filter((p) => !p.retiredOn);
  const chosen = topics.length ? topics : [...new Set(live.map((p) => p.topic))];
  const byTopic = new Map<TopicId, PromptMeta[]>();
  for (const p of live)
    if (chosen.includes(p.topic)) (byTopic.get(p.topic) ?? byTopic.set(p.topic, []).get(p.topic)!).push(p);
  const out: PromptMeta[] = [];
  const used = new Set<string>();
  let order: TopicId[] = [];
  let guard = 0;
  while (out.length < count && guard++ < count * 20) {
    if (!order.length) order = shuffle([...byTopic.keys()], rng);
    if (!order.length) break;
    const t = order.shift()!;
    const all = (byTopic.get(t) ?? []).filter((p) => !used.has(p.id));
    const fresh = all.filter((p) => !recent.has(p.id));
    const from = fresh.length ? fresh : all;
    if (!from.length) {
      byTopic.delete(t);
      continue;
    }
    const p = from[Math.floor(rng() * from.length)]!;
    out.push(p);
    used.add(p.id);
  }
  return out;
}
