/**
 * The daily's backend. Phase 3: local matching, unranked. Phase 4 adds the server-scored ranked daily
 * (answers never reach the client before submission) and falls back to this when the server is unreachable.
 */
import type { PromptMeta } from "../../engine/types.ts";
import { loadPrompts } from "./content.ts";
import { localBackend, type RoundBackend } from "./round.ts";

export async function dailyBackend(_dateKey: string, metas: PromptMeta[]): Promise<RoundBackend> {
  return localBackend(await loadPrompts(metas.map((m) => m.id)));
}
