import type { TopicId } from "./types.ts";

export interface TopicInfo {
  id: TopicId;
  name: string;
  short: string;
  blurb: string;
}

/** Display order for pickers and reports. */
export const TOPICS: readonly TopicInfo[] = [
  { id: "statics-dynamics", name: "Statics & Dynamics", short: "Statics", blurb: "Forces, equilibrium, motion" },
  {
    id: "mechanics-of-materials",
    name: "Mechanics of Materials",
    short: "Mech of Mat",
    blurb: "Stress, strain, deflection",
  },
  { id: "materials", name: "Materials", short: "Materials", blurb: "Concrete, steel, asphalt, wood, aggregate" },
  {
    id: "structural-analysis",
    name: "Structural Analysis",
    short: "Analysis",
    blurb: "Trusses, frames, influence lines",
  },
  { id: "structural-design", name: "Structural Design", short: "Design", blurb: "Steel, concrete, timber, masonry" },
  { id: "geotechnical", name: "Geotechnical", short: "Geotech", blurb: "Soils, foundations, slopes" },
  { id: "fluids-hydraulics", name: "Fluid Mechanics & Hydraulics", short: "Fluids", blurb: "Pipes, channels, pumps" },
  {
    id: "hydrology-water-resources",
    name: "Hydrology & Water Resources",
    short: "Hydrology",
    blurb: "Rainfall, runoff, storage",
  },
  { id: "environmental", name: "Environmental", short: "Environmental", blurb: "Water and wastewater treatment" },
  {
    id: "transportation",
    name: "Transportation & Traffic",
    short: "Transportation",
    blurb: "Highways, traffic, pavements",
  },
  { id: "surveying", name: "Surveying", short: "Surveying", blurb: "Leveling, traversing, mapping" },
  {
    id: "construction-management",
    name: "Construction Management & Estimating",
    short: "Construction",
    blurb: "Scheduling, cost, contracts",
  },
  { id: "engineering-economics", name: "Engineering Economics", short: "Economics", blurb: "Time value of money" },
  {
    id: "ethics-practice",
    name: "Ethics & Professional Practice",
    short: "Ethics",
    blurb: "Licensure, codes of ethics",
  },
  {
    id: "codes-standards",
    name: "Codes & Standards",
    short: "Codes",
    blurb: "ASCE 7, ACI 318, AISC 360, AASHTO, OSHA",
  },
  {
    id: "math-statistics",
    name: "Math & Statistics",
    short: "Math & Stats",
    blurb: "Calculus, numerical methods, probability",
  },
  {
    id: "history-famous-structures",
    name: "Engineering History & Famous Structures",
    short: "History",
    blurb: "Landmarks, failures, pioneers",
  },
  { id: "industry-jobsite", name: "Industry & Jobsite", short: "Jobsite", blurb: "Equipment, trades, field slang" },
];

export const TOPIC_IDS: readonly TopicId[] = TOPICS.map((t) => t.id);
const BY_ID = new Map(TOPICS.map((t) => [t.id, t]));
export function topicInfo(id: TopicId): TopicInfo {
  const t = BY_ID.get(id);
  if (!t) throw new Error(`Unknown topic ${id}`);
  return t;
}
export function isTopicId(x: string): x is TopicId {
  return BY_ID.has(x as TopicId);
}
