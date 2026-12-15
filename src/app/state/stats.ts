/** Local play history, streaks and study strengths. Synced to Supabase when signed in (Phase 4). */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FeArea, Tier, TopicId } from "../../engine/types.ts";
import { addDays } from "../../engine/dates.ts";

export type Mode = "daily" | "practice" | "fe";

export interface ItemRecord {
  promptId: string;
  topic: TopicId;
  fe: FeArea[];
  /** What the player typed for the accepted answer (null = miss). */
  typed: string | null;
  answerName: string | null;
  tier: Tier | null;
  points: number;
  judged?: boolean;
}

export interface RoundRecord {
  id: string;
  mode: Mode;
  dateKey: string;
  dailyNo?: number;
  ranked?: boolean;
  at: number;
  points: number;
  items: ItemRecord[];
}

interface StatsState {
  rounds: RoundRecord[];
  /** Recently seen prompt ids (practice avoids them). */
  recent: string[];
  addRound: (r: RoundRecord) => void;
  /** Rounds from another device (sync): added or replaced by id, history kept in play order. */
  mergeRounds: (rs: RoundRecord[]) => void;
  clear: () => void;
}

const MAX_ROUNDS = 1000;
const MAX_RECENT = 120;

export const useStats = create<StatsState>()(
  persist(
    (set) => ({
      rounds: [],
      recent: [],
      addRound: (r) =>
        set((s) => ({
          rounds: [...s.rounds.filter((x) => x.id !== r.id), r].slice(-MAX_ROUNDS),
          recent: [...r.items.map((i) => i.promptId), ...s.recent.filter((id) => !r.items.some((i) => i.promptId === id))].slice(0, MAX_RECENT),
        })),
      mergeRounds: (rs) =>
        set((s) => {
          const byId = new Map(s.rounds.map((r) => [r.id, r]));
          for (const r of rs) byId.set(r.id, r);
          return { rounds: [...byId.values()].sort((a, b) => a.at - b.at).slice(-MAX_ROUNDS) };
        }),
      clear: () => set({ rounds: [], recent: [] }),
    }),
    { name: "civillion:stats", version: 1 },
  ),
);

export const dailyRecord = (rounds: readonly RoundRecord[], dateKey: string): RoundRecord | undefined =>
  rounds.find((r) => r.mode === "daily" && r.dateKey === dateKey);

/** Consecutive daily days ending today (or yesterday, if today isn't played yet). */
export function streaks(rounds: readonly RoundRecord[], today: string): { current: number; longest: number } {
  const days = new Set(rounds.filter((r) => r.mode === "daily").map((r) => r.dateKey));
  let current = 0;
  let d = days.has(today) ? today : addDays(today, -1);
  while (days.has(d)) {
    current++;
    d = addDays(d, -1);
  }
  const sorted = [...days].sort();
  let longest = 0;
  let run = 0;
  let prev = "";
  for (const k of sorted) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  return { current, longest };
}

export interface Accuracy {
  played: number;
  answered: number;
  points: number;
}

export function accuracyBy<K extends string>(rounds: readonly RoundRecord[], key: (i: ItemRecord) => K[]): Map<K, Accuracy> {
  const m = new Map<K, Accuracy>();
  for (const r of rounds)
    for (const i of r.items)
      for (const k of key(i)) {
        const a = m.get(k) ?? { played: 0, answered: 0, points: 0 };
        a.played++;
        if (i.tier != null) a.answered++;
        a.points += i.points;
        m.set(k, a);
      }
  return m;
}

export function summary(rounds: readonly RoundRecord[]) {
  const daily = rounds.filter((r) => r.mode === "daily");
  const items = rounds.flatMap((r) => r.items);
  return {
    rounds: rounds.length,
    dailies: daily.length,
    bestDaily: daily.reduce((m, r) => Math.max(m, r.points), 0),
    bestRound: rounds.reduce((m, r) => Math.max(m, r.points), 0),
    accuracy: items.length ? items.filter((i) => i.tier != null).length / items.length : 0,
    deepCuts: items.filter((i) => (i.tier ?? -1) >= 4).length,
  };
}
