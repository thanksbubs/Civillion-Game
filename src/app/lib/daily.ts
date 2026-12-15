/**
 * Round backends that talk to the server.
 * - Ranked daily: the `daily` Edge Function scores every guess; answers arrive only from finish().
 *   If the server can't be reached when the round starts, the daily falls back to local matching and
 *   is recorded as unranked.
 * - Practice / FE: local matching, with the optional `judge` function as a second opinion.
 */
import type {
  DailyFinishResponse,
  DailyOpenResponse,
  DailyStartResponse,
  GuessResult,
  PublicItem,
} from "../../engine/protocol.ts";
import type { PromptMeta } from "../../engine/types.ts";
import { BACKEND_ENABLED } from "./config.ts";
import { loadPrompts } from "./content.ts";
import { localBackend, type LocalJudge, type RoundBackend, type SettledItem } from "./round.ts";
import { BackendError, ensureSession, getSupabase, invoke } from "./supabase.ts";

const settled = (i: PublicItem): SettledItem => ({
  typed: i.typed,
  name: i.name,
  tier: i.tier,
  ...(i.judged ? { judged: true } : {}),
});

/** Server-scored daily. Throws BackendError from start() if the server can't be reached. */
export function serverDailyBackend(): RoundBackend {
  let dateKey = "";
  const call = async <T>(body: Record<string, unknown>) => invoke<T>(await ensureSession(), "daily", body);
  const b: RoundBackend = {
    ranked: true,
    async start() {
      const r = await call<DailyStartResponse>({ action: "start" });
      if (r.status === "unavailable") throw new BackendError("No daily on the server yet", 409, "unavailable");
      dateKey = r.dateKey;
      b.info = { dateKey: r.dateKey, dailyNo: r.dailyNo };
      const index = r.status === "finished" ? r.prompts.length : r.resumeAt;
      return {
        prompts: r.prompts,
        ...(index > 0 ? { resume: { index, settled: r.items.slice(0, index).map(settled) } } : {}),
      };
    },
    async open(index) {
      const r = await call<DailyOpenResponse>({ action: "open", dateKey, index });
      return r.remainingMs;
    },
    async guess(index, text) {
      return call<GuessResult>({ action: "guess", dateKey, index, text });
    },
    async miss(index) {
      await call({ action: "miss", dateKey, index });
    },
    async finish() {
      const r = await call<DailyFinishResponse>({ action: "finish", dateKey });
      return r.reveal;
    },
  };
  return b;
}

/** The daily: ranked when the server answers, otherwise local and unranked. */
export async function dailyBackend(_dateKey: string, metas: PromptMeta[]): Promise<RoundBackend> {
  if (BACKEND_ENABLED) {
    const server = serverDailyBackend();
    try {
      const start = await server.start();
      return { ...server, start: async () => start, get info() { return server.info; } };
    } catch (e) {
      // Network trouble or a server without today's daily: play locally (unranked) rather than not at all.
      if (!(e instanceof BackendError) || e.status === 0 || e.status >= 500 || e.code === "unavailable") {
        console.warn("Daily server unavailable; playing unranked", e);
      } else throw e;
    }
  }
  return localBackend(await loadPrompts(metas.map((m) => m.id)));
}

let judgeOff = false;

/** The judge for practice / FE, or undefined when it can't run (offline build, no session yet, disabled). */
export function localJudge(): LocalJudge | undefined {
  if (!BACKEND_ENABLED || judgeOff) return undefined;
  return async (promptId, text) => {
    if (judgeOff || !navigator.onLine) return null;
    const c = await getSupabase();
    const { data } = await c.auth.getSession();
    if (!data.session) return null; // never create an account just to ask the judge
    const r = await invoke<GuessResult & { disabled?: boolean }>(c, "judge", { promptId, text });
    if (r.disabled) judgeOff = true;
    return r.kind === "match" ? r : null;
  };
}
