/**
 * Stats sync: play history follows a player across devices once they have a session.
 * - pull: rounds stored on the server that this device lacks (and ranked dailies, which replace any local copy)
 * - push: this device's unranked rounds the server lacks (ranked dailies are written by the server itself)
 * Never creates a session: a player who has only ever practised offline stays fully local.
 */
import type { FeArea, Tier, TopicId } from "../../engine/types.ts";
import { onUserChange } from "../state/account.ts";
import { useSettings } from "../state/settings.ts";
import { useStats, type ItemRecord, type Mode, type RoundRecord } from "../state/stats.ts";
import { BACKEND_ENABLED } from "./config.ts";
import { getSupabase, hasStoredSession } from "./supabase.ts";

interface Row {
  id: string;
  mode: Mode;
  date_key: string;
  daily_no: number | null;
  ranked: boolean;
  points: number;
  items: unknown;
  played_at: string;
}

const isItem = (x: unknown): x is ItemRecord =>
  !!x && typeof x === "object" && typeof (x as ItemRecord).promptId === "string" && typeof (x as ItemRecord).points === "number";

const fromRow = (r: Row): RoundRecord => ({
  id: r.id,
  mode: r.mode,
  dateKey: r.date_key,
  ...(r.daily_no ? { dailyNo: r.daily_no } : {}),
  ranked: r.ranked,
  at: Date.parse(r.played_at),
  points: r.points,
  items: (Array.isArray(r.items) ? r.items : []).filter(isItem).map((i) => ({
    promptId: i.promptId,
    topic: i.topic as TopicId,
    fe: (Array.isArray(i.fe) ? i.fe : []) as FeArea[],
    typed: i.typed ?? null,
    answerName: i.answerName ?? null,
    tier: (i.tier ?? null) as Tier | null,
    points: i.points,
    ...(i.judged ? { judged: true } : {}),
  })),
});

const toRow = (r: RoundRecord) => ({
  id: r.id,
  mode: r.mode,
  date_key: r.dateKey,
  daily_no: r.dailyNo ?? null,
  ranked: false,
  points: r.points,
  items: r.items,
  played_at: new Date(r.at).toISOString(),
});

const ID_OK = /^[a-z]+-[0-9a-z-]{1,40}$/;

let running: Promise<void> | null = null;
let again = false;

export async function syncNow(): Promise<void> {
  if (!BACKEND_ENABLED || !hasStoredSession()) return;
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    const c = await getSupabase();
    const { data: s } = await c.auth.getSession();
    if (!s.session) return;
    const { data, error } = await c
      .from("user_rounds")
      .select("id, mode, date_key, daily_no, ranked, points, items, played_at")
      .order("played_at", { ascending: false })
      .limit(1000);
    if (error) throw error;
    const remote = (data as Row[]).map(fromRow);
    const local = new Map(useStats.getState().rounds.map((r) => [r.id, r]));
    const incoming = remote.filter((r) => {
      const l = local.get(r.id);
      return !l || (r.ranked && !l.ranked);
    });
    if (incoming.length) useStats.getState().mergeRounds(incoming);
    const have = new Set(remote.map((r) => r.id));
    const outgoing = [...local.values()].filter((r) => !have.has(r.id) && !r.ranked && ID_OK.test(r.id)).slice(-300);
    for (let i = 0; i < outgoing.length; i += 100) {
      const { error: e } = await c
        .from("user_rounds")
        .upsert(outgoing.slice(i, i + 100).map(toRow), { onConflict: "user_id,id", ignoreDuplicates: true });
      if (e) throw e;
    }
  })().finally(() => {
    running = null;
    if (again) {
      again = false;
      void syncNow().catch(() => {});
    }
  });
  return running;
}

let timer: ReturnType<typeof setTimeout> | null = null;
export function syncSoon(delay = 800): void {
  if (!BACKEND_ENABLED) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void syncNow().catch((e) => console.warn("stats sync failed", e)), delay);
}

/** Server copies of this player's rounds are removed too (leaderboard results stay). */
export async function deleteSyncedRounds(): Promise<void> {
  if (!BACKEND_ENABLED || !hasStoredSession()) return;
  const c = await getSupabase();
  const { data: s } = await c.auth.getSession();
  if (!s.session) return;
  const { error } = await c.from("user_rounds").delete().eq("user_id", s.session.user.id);
  if (error) throw error;
}

/** Profile display name: push local edits, adopt the server's name on a fresh device. */
export async function pushDisplayName(name: string): Promise<void> {
  if (!BACKEND_ENABLED || !hasStoredSession()) return;
  const c = await getSupabase();
  const { data: s } = await c.auth.getSession();
  if (!s.session) return;
  const v = name.trim();
  const { error } = await c
    .from("profiles")
    .update({ display_name: v.length >= 2 ? v : null })
    .eq("id", s.session.user.id);
  if (error) throw error;
}

async function pullDisplayName(userId: string) {
  const c = await getSupabase();
  const { data } = await c.from("profiles").select("display_name").eq("id", userId).maybeSingle();
  const server = (data as { display_name: string | null } | null)?.display_name ?? null;
  const local = useSettings.getState().playerName.trim();
  if (server && !local) useSettings.getState().set({ playerName: server });
  else if (local.length >= 2 && local !== server) await pushDisplayName(local);
}

let started = false;
export function startSync(): void {
  if (!BACKEND_ENABLED || started) return;
  started = true;
  onUserChange((u) => {
    if (!u) return;
    syncSoon(0);
    void pullDisplayName(u.id).catch(() => {});
  });
}
