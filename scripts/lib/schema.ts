import { z } from "zod";
import { TOPIC_IDS } from "../../src/engine/topics.ts";
import { FE_AREA_IDS } from "../../src/engine/fe.ts";
import { isDateKey } from "../../src/engine/dates.ts";

const dateKey = z.string().refine(isDateKey, "must be YYYY-MM-DD");
const shortText = z.string().trim().min(1).max(60);

export const AnswerSchema = z.strictObject({
  name: shortText,
  tier: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  aliases: z.array(shortText).optional(),
  note: z.string().trim().min(1).max(160).optional(),
});

export const PromptSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "kebab-case id"),
  topic: z.enum(TOPIC_IDS as [string, ...string[]]),
  text: z
    .string()
    .trim()
    .regex(/^Name (?:a|an|one|any|something) /, 'must start with "Name a/an/one/any/something "')
    .max(110),
  difficulty: z.enum(["intro", "fe", "practitioner"]),
  fe: z.array(z.enum(FE_AREA_IDS as [string, ...string[]])),
  addedOn: dateKey,
  retiredOn: dateKey.optional(),
  answers: z.array(AnswerSchema).min(1),
});

export const TopicFileSchema = z.strictObject({
  topic: z.enum(TOPIC_IDS as [string, ...string[]]),
  prompts: z.array(PromptSchema),
});
