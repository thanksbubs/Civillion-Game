/**
 * Storage for the daily and the judge: Supabase (production, service-role client) and in-memory (tests, dev).
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { DailyResultSummary } from "../engine/protocol.ts";
import type { DailySession, DailyStore, RoundItemRecord } from "./daily.ts";
import type { CachedVerdict, JudgeStore } from "./judge.ts";

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

// ───────────────────────────────────────────── in-memory

export class MemoryStore implements DailyStore, JudgeStore {
  sessions = new Map<string, DailySession>();
  results = new Map<string, { result: DailyResultSummary; items: RoundItemRecord[] }>();
  cache = new Map<string, CachedVerdict & { rawInput: string }>();
  usage = new Map<string, number>();

  async get(userId: string, dateKey: string) {
    const s = this.sessions.get(`${userId}|${dateKey}`);
    return s ? clone(s) : null;
  }
  async create(s: DailySession) {
    const k = `${s.userId}|${s.dateKey}`;
    if (!this.sessions.has(k)) this.sessions.set(k, clone(s));
    return clone(this.sessions.get(k)!);
  }
  async update(s: DailySession, expectedRev: number) {
    const k = `${s.userId}|${s.dateKey}`;
    const cur = this.sessions.get(k);
    if (!cur || cur.rev !== expectedRev) return false;
    this.sessions.set(k, { ...clone(s), rev: expectedRev + 1 });
    return true;
  }
  async saveResult(s: DailySession, result: DailyResultSummary, items: RoundItemRecord[]) {
    const k = `${s.userId}|${s.dateKey}`;
    if (!this.results.has(k)) this.results.set(k, { result: clone(result), items: clone(items) });
  }
  async getCached(promptId: string, promptFp: string, inputKey: string) {
    const v = this.cache.get(`${promptId}|${promptFp}|${inputKey}`);
    if (!v) return null;
    const { rawInput: _raw, ...rest } = v;
    return rest;
  }
  async putCached(promptId: string, promptFp: string, inputKey: string, rawInput: string, v: CachedVerdict) {
    const k = `${promptId}|${promptFp}|${inputKey}`;
    if (!this.cache.has(k)) this.cache.set(k, { ...v, rawInput });
  }
  async take(userId: string, day: string, limit: number) {
    const k = `${userId}|${day}`;
    const n = this.usage.get(k) ?? 0;
    if (n >= limit) return false;
    this.usage.set(k, n + 1);
    return true;
  }
}

// ───────────────────────────────────────────── Supabase (service role: bypasses RLS)

interface SessionRow {
  user_id: string;
  date_key: string;
  daily_no: number;
  content_fp: string;
  prompt_ids: string[];
  items: DailySession["items"];
  started_at: string;
  finished_at: string | null;
  rev: number;
}

const toRow = (s: DailySession): SessionRow => ({
  user_id: s.userId,
  date_key: s.dateKey,
  daily_no: s.dailyNo,
  content_fp: s.contentFp,
  prompt_ids: s.promptIds,
  items: s.items,
  started_at: new Date(s.startedAt).toISOString(),
  finished_at: s.finishedAt === null ? null : new Date(s.finishedAt).toISOString(),
  rev: s.rev,
});

const fromRow = (r: SessionRow): DailySession => ({
  userId: r.user_id,
  dateKey: r.date_key,
  dailyNo: r.daily_no,
  contentFp: r.content_fp,
  promptIds: r.prompt_ids,
  items: r.items,
  startedAt: Date.parse(r.started_at),
  finishedAt: r.finished_at ? Date.parse(r.finished_at) : null,
  rev: r.rev,
});

function check(error: { message: string } | null, what: string) {
  if (error) throw new Error(`${what}: ${error.message}`);
}

export class SupabaseStore implements DailyStore, JudgeStore {
  constructor(private db: SupabaseClient) {}

  async get(userId: string, dateKey: string) {
    const { data, error } = await this.db
      .from("daily_sessions")
      .select("*")
      .eq("user_id", userId)
      .eq("date_key", dateKey)
      .maybeSingle();
    check(error, "load session");
    return data ? fromRow(data as SessionRow) : null;
  }

  async create(s: DailySession) {
    const { error } = await this.db
      .from("daily_sessions")
      .upsert(toRow(s), { onConflict: "user_id,date_key", ignoreDuplicates: true });
    check(error, "create session");
    const got = await this.get(s.userId, s.dateKey);
    if (!got) throw new Error("create session: row missing after insert");
    return got;
  }

  async update(s: DailySession, expectedRev: number) {
    const { data, error } = await this.db
      .from("daily_sessions")
      .update({
        items: s.items,
        finished_at: s.finishedAt === null ? null : new Date(s.finishedAt).toISOString(),
        rev: expectedRev + 1,
      })
      .eq("user_id", s.userId)
      .eq("date_key", s.dateKey)
      .eq("rev", expectedRev)
      .select("rev");
    check(error, "update session");
    return (data?.length ?? 0) === 1;
  }

  async saveResult(s: DailySession, result: DailyResultSummary, items: RoundItemRecord[]) {
    const finishedAt = new Date(s.finishedAt ?? Date.now()).toISOString();
    const r1 = await this.db.from("daily_results").upsert(
      {
        user_id: s.userId,
        date_key: s.dateKey,
        daily_no: s.dailyNo,
        points: result.points,
        tiers: result.tiers,
        answered: result.tiers.filter((t) => t >= 0).length,
        finished_at: finishedAt,
      },
      { onConflict: "user_id,date_key", ignoreDuplicates: true },
    );
    check(r1.error, "save result");
    // The ranked record replaces any unranked copy of today's daily the player synced from another device.
    const r2 = await this.db.from("user_rounds").upsert(
      {
        user_id: s.userId,
        id: `daily-${s.dateKey}`,
        mode: "daily",
        date_key: s.dateKey,
        daily_no: s.dailyNo,
        ranked: true,
        points: result.points,
        items,
        played_at: finishedAt,
      },
      { onConflict: "user_id,id" },
    );
    check(r2.error, "save round");
  }

  async getCached(promptId: string, promptFp: string, inputKey: string) {
    const { data, error } = await this.db
      .from("judge_cache")
      .select("verdict, answer_name, tier, reason")
      .eq("prompt_id", promptId)
      .eq("prompt_fp", promptFp)
      .eq("input_key", inputKey)
      .maybeSingle();
    check(error, "judge cache");
    if (!data) return null;
    const d = data as { verdict: CachedVerdict["verdict"]; answer_name: string | null; tier: number | null; reason: string | null };
    return { verdict: d.verdict, answerName: d.answer_name, tier: d.tier as CachedVerdict["tier"], reason: d.reason ?? "" };
  }

  async putCached(promptId: string, promptFp: string, inputKey: string, rawInput: string, v: CachedVerdict) {
    const { error } = await this.db.from("judge_cache").upsert(
      {
        prompt_id: promptId,
        prompt_fp: promptFp,
        input_key: inputKey,
        verdict: v.verdict,
        answer_name: v.answerName,
        tier: v.tier,
        reason: v.reason,
        raw_input: rawInput,
      },
      { onConflict: "prompt_id,prompt_fp,input_key", ignoreDuplicates: true },
    );
    check(error, "judge cache write");
  }

  async take(userId: string, day: string, limit: number) {
    const { data, error } = await this.db.rpc("judge_take", { p_user: userId, p_day: day, p_limit: limit });
    check(error, "judge usage");
    return data === true;
  }
}
