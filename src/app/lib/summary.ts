import summaryJson from "../../generated/content-summary.json";
import milestonesJson from "../../../content/milestones.json";
import type { Milestone } from "../../engine/scoring.ts";
import type { TopicId } from "../../engine/types.ts";

/** What Home needs from the bank without loading the prompt index: counts and milestones. */
const summary = summaryJson as { livePrompts: number; topics: TopicId[] };
export const LIVE_PROMPTS = summary.livePrompts;
export const TOPICS_WITH_CONTENT = summary.topics;
export const MILESTONES = (milestonesJson as { milestones: Milestone[] }).milestones;
