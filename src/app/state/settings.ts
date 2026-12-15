import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TopicId } from "../../engine/types.ts";

/** null = all topics, [] = none selected. */
export type TopicSelection = TopicId[] | null;

export type ThemePref = "system" | "light" | "dark";
export type MotionPref = "system" | "reduce" | "full";

interface SettingsState {
  theme: ThemePref;
  sound: boolean;
  motion: MotionPref;
  practiceTopics: TopicSelection;
  partyTopics: TopicSelection;
  partyLives: number;
  partyTurnSeconds: number;
  playerName: string;
  seenHowTo: boolean;
  set: (patch: Partial<Omit<SettingsState, "set">>) => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: "system",
      sound: false,
      motion: "system",
      practiceTopics: null,
      partyTopics: null,
      partyLives: 3,
      partyTurnSeconds: 25,
      playerName: "",
      seenHowTo: false,
      set: (patch) => set(patch),
    }),
    { name: "civillion:settings", version: 1 },
  ),
);
