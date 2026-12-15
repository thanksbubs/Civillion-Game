/** Content and engine types. Pure data: shared by the client, scripts and Edge Functions. */

export type TopicId =
  | "statics-dynamics"
  | "mechanics-of-materials"
  | "materials"
  | "structural-analysis"
  | "structural-design"
  | "geotechnical"
  | "fluids-hydraulics"
  | "hydrology-water-resources"
  | "environmental"
  | "transportation"
  | "surveying"
  | "construction-management"
  | "engineering-economics"
  | "ethics-practice"
  | "codes-standards"
  | "math-statistics"
  | "history-famous-structures"
  | "industry-jobsite";

export type FeArea =
  | "math-stats"
  | "ethics"
  | "economics"
  | "statics"
  | "dynamics"
  | "mechanics-of-materials"
  | "materials"
  | "fluid-mechanics"
  | "surveying"
  | "water-resources-environmental"
  | "structural"
  | "geotechnical"
  | "transportation"
  | "construction";

export type Difficulty = "intro" | "fe" | "practitioner";
export type Tier = 0 | 1 | 2 | 3 | 4 | 5;

/** One accepted answer as authored in content/topics/*.json. */
export interface Answer {
  name: string;
  tier: Tier;
  aliases?: string[];
  note?: string;
}

/** One prompt as authored in content/topics/*.json. */
export interface Prompt {
  id: string;
  topic: TopicId;
  text: string;
  difficulty: Difficulty;
  fe: FeArea[];
  addedOn: string; // YYYY-MM-DD
  /** First day (YYYY-MM-DD, America/New_York) the prompt is no longer scheduled. Never delete prompts; retire them. */
  retiredOn?: string;
  answers: Answer[];
}

/** Prompt metadata without answers: safe to ship for the daily and pickers. */
export type PromptMeta = Omit<Prompt, "answers"> & { answerCount: number };

export interface TopicFile {
  topic: TopicId;
  prompts: Prompt[];
}
