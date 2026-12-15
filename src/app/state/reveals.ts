/** Review data for finished rounds. In memory, plus localStorage for dailies (so the review survives reloads). */
import { create } from "zustand";
import type { RevealPrompt } from "../lib/round.ts";

const KEY = (dateKey: string) => `civillion:reveal:${dateKey}`;

interface RevealState {
  byRound: Record<string, RevealPrompt[]>;
  put: (roundId: string, reveal: RevealPrompt[], dailyKey?: string) => void;
}

export const useReveals = create<RevealState>()((set) => ({
  byRound: {},
  put: (roundId, reveal, dailyKey) => {
    if (dailyKey) {
      try {
        localStorage.setItem(KEY(dailyKey), JSON.stringify(reveal));
      } catch {
        /* storage full or blocked: the review can be rebuilt from topic bundles */
      }
    }
    set((s) => ({ byRound: { ...s.byRound, [roundId]: reveal } }));
  },
}));

export function storedDailyReveal(dateKey: string): RevealPrompt[] | null {
  try {
    const raw = localStorage.getItem(KEY(dateKey));
    return raw ? (JSON.parse(raw) as RevealPrompt[]) : null;
  } catch {
    return null;
  }
}
