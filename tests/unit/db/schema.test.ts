/** Migrations + RLS + RPCs, run in PGlite with a Supabase auth stand-in (see harness.ts). */
import { beforeAll, describe, expect, test } from "vitest";
import { createDb, uid, type Db } from "./harness.ts";

let db: Db;
const A = uid(1);
const B = uid(2);
const C = uid(3);
const ANON = uid(9);

const today = async () => (await db.sql<{ d: string }>("select public.today_et()::text as d"))[0]!.d;
const daysAgo = async (n: number) =>
  (await db.sql<{ d: string }>(`select (public.today_et() - $1::int)::text as d`, [n]))[0]!.d;

async function result(user: string, date: string, points: number, tiers = [0, 1, 2, -1, 3, 4, 5]) {
  await db.as(
    "service_role",
    null,
    `insert into public.daily_results (user_id, date_key, daily_no, points, tiers, answered)
     values ($1, $2, 1, $3, $4, $5)`,
    [user, date, points, tiers, tiers.filter((t) => t >= 0).length],
  );
}

beforeAll(async () => {
  db = await createDb();
  await db.addUser(A);
  await db.addUser(B);
  await db.addUser(C);
  await db.addUser(ANON, { anonymous: true });
});

describe("profiles", () => {
  test("created for every new auth user, anonymous included", async () => {
    const rows = await db.sql("select id from public.profiles order by id");
    expect(rows.map((r) => r.id)).toEqual([A, B, C, ANON]);
  });

  test("a user reads only their own profile", async () => {
    const rows = await db.as("authenticated", A, "select id from public.profiles");
    expect(rows).toEqual([{ id: A }]);
    expect(await db.as("anon", null, "select id from public.profiles").catch((e) => e.message)).toMatch(/permission denied/);
  });

  test("display name: own row only, validated", async () => {
    await db.as("authenticated", A, "update public.profiles set display_name = 'Ada L.' where id = $1", [A]);
    await db.as("authenticated", A, "update public.profiles set display_name = 'Hijack' where id = $1", [B]);
    const names = await db.sql<{ id: string; display_name: string | null }>(
      "select id, display_name from public.profiles where id in ($1, $2) order by id",
      [A, B],
    );
    expect(names).toEqual([
      { id: A, display_name: "Ada L." },
      { id: B, display_name: null },
    ]);
    for (const bad of ["a@b.com", "<b>x</b>", " padded", "x", "x".repeat(25), "see http://x"]) {
      await expect(
        db.as("authenticated", A, "update public.profiles set display_name = $2 where id = $1", [A, bad]),
      ).rejects.toThrow(/profiles_display_name_ok/);
    }
  });

  test("only display_name is writable", async () => {
    await expect(
      db.as("authenticated", A, "update public.profiles set created_at = now() where id = $1", [A]),
    ).rejects.toThrow(/permission denied/);
    await expect(db.as("authenticated", A, "insert into public.profiles (id) values ($1)", [uid(50)])).rejects.toThrow(
      /permission denied/,
    );
  });
});

describe("daily results and sessions", () => {
  test("clients cannot write results or sessions", async () => {
    await expect(
      db.as(
        "authenticated",
        A,
        `insert into public.daily_results (user_id, date_key, daily_no, points, tiers, answered) values ($1, now(), 1, 700, '{5}', 1)`,
        [A],
      ),
    ).rejects.toThrow(/permission denied/);
    await expect(
      db.as(
        "authenticated",
        A,
        `insert into public.daily_sessions (user_id, date_key, daily_no, content_fp, prompt_ids, items) values ($1, now(), 1, 'x', '{}', '[]')`,
        [A],
      ),
    ).rejects.toThrow(/permission denied/);
  });

  test("the service role writes; each user reads only their own", async () => {
    const d = await today();
    await result(A, d, 400);
    await result(B, d, 300);
    await result(C, d, 300);
    await result(ANON, d, 600);
    const mine = await db.as<{ user_id: string }>("authenticated", A, "select user_id from public.daily_results");
    expect(mine).toEqual([{ user_id: A }]);
    await db.as(
      "service_role",
      null,
      `insert into public.daily_sessions (user_id, date_key, daily_no, content_fp, prompt_ids, items) values ($1, $2, 1, 'fp', '{a}', '[]')`,
      [B, d],
    );
    expect(await db.as("authenticated", A, "select * from public.daily_sessions")).toEqual([]);
    expect(await db.as("authenticated", B, "select user_id from public.daily_sessions")).toEqual([{ user_id: B }]);
  });

  test("one result per user per day; tiers validated", async () => {
    const d = await today();
    await expect(result(A, d, 10)).rejects.toThrow(/duplicate key/);
    await expect(result(A, await daysAgo(40), 10, [6])).rejects.toThrow(/check constraint/);
  });
});

describe("user_rounds (stats sync)", () => {
  const row = (id: string, ranked = false) => [
    `insert into public.user_rounds (id, mode, date_key, points, items, ranked) values ($1, 'practice', now(), 100, '[]', $2)`,
    [id, ranked],
  ] as const;

  test("insert own unranked rounds, read and delete own", async () => {
    await db.as("authenticated", A, ...row("practice-abc"));
    expect(await db.as("authenticated", A, "select id, user_id from public.user_rounds")).toEqual([
      { id: "practice-abc", user_id: A },
    ]);
    expect(await db.as("authenticated", B, "select id from public.user_rounds")).toEqual([]);
    await db.as("authenticated", B, "delete from public.user_rounds");
    expect(await db.sql("select id from public.user_rounds")).toHaveLength(1);
    await db.as("authenticated", A, "delete from public.user_rounds where id = 'practice-abc'");
    expect(await db.sql("select id from public.user_rounds")).toHaveLength(0);
  });

  test("clients cannot claim ranked rounds or write for others", async () => {
    await expect(db.as("authenticated", A, ...row("daily-2026-12-15", true))).rejects.toThrow(/row-level security/);
    await expect(
      db.as(
        "authenticated",
        A,
        `insert into public.user_rounds (user_id, id, mode, date_key, points, items) values ($1, 'fe-x1', 'fe', now(), 1, '[]')`,
        [B],
      ),
    ).rejects.toThrow(/row-level security/);
    await expect(db.as("authenticated", A, "update public.user_rounds set points = 700")).rejects.toThrow(
      /permission denied/,
    );
  });

  test("ids and sizes are validated", async () => {
    await expect(db.as("authenticated", A, ...row("Robert'); drop table x"))).rejects.toThrow(/check constraint/);
    const big = JSON.stringify(Array.from({ length: 11 }, () => ({})));
    await expect(
      db.as(
        "authenticated",
        A,
        `insert into public.user_rounds (id, mode, date_key, points, items) values ('fe-big', 'fe', now(), 1, $1)`,
        [big],
      ),
    ).rejects.toThrow(/check constraint/);
  });
});

describe("groups", () => {
  let gid = "";
  let code = "";

  test("create_group makes the caller owner and member, with a 6-char code", async () => {
    const [g] = await db.as<{ id: string; code: string; name: string }>(
      "authenticated",
      A,
      "select * from public.create_group('  CE 3rd floor study  ')",
    );
    expect(g!.name).toBe("CE 3rd floor study");
    expect(g!.code).toMatch(/^[A-HJ-NP-Z2-9]{6}$/);
    gid = g!.id;
    code = g!.code;
    expect(await db.as("authenticated", A, "select is_owner, members from public.my_groups()")).toEqual([
      { is_owner: true, members: 1 },
    ]);
  });

  test("non-members cannot see the group or its members", async () => {
    expect(await db.as("authenticated", B, "select * from public.groups")).toEqual([]);
    expect(await db.as("authenticated", B, "select * from public.group_members")).toEqual([]);
    await expect(
      db.as("authenticated", B, "insert into public.group_members (group_id, user_id) values ($1, $2)", [gid, B]),
    ).rejects.toThrow(/permission denied/);
  });

  test("join by code (case-insensitive, idempotent); bad codes fail", async () => {
    await db.as("authenticated", B, "select * from public.join_group($1)", [code.toLowerCase()]);
    await db.as("authenticated", B, "select * from public.join_group($1)", [` ${code} `]);
    expect(await db.as("authenticated", B, "select members from public.my_groups()")).toEqual([{ members: 2 }]);
    expect(await db.as("authenticated", B, "select user_id from public.group_members order by user_id")).toEqual([
      { user_id: A },
      { user_id: B },
    ]);
    await expect(db.as("authenticated", C, "select * from public.join_group('ZZZZZZ')")).rejects.toThrow(
      /No group with that code/,
    );
    await expect(db.as("anon", null, "select * from public.join_group($1)", [code])).rejects.toThrow(
      /permission denied/,
    );
  });

  test("group leaderboard needs membership", async () => {
    await expect(
      db.as("authenticated", C, "select * from public.leaderboard_daily(null, $1)", [gid]),
    ).rejects.toThrow(/Not a member/);
    const rows = await db.as<{ display_name: string; points: number }>(
      "authenticated",
      B,
      "select display_name, points from public.leaderboard_daily(null, $1)",
      [gid],
    );
    expect(rows.map((r) => r.points)).toEqual([400, 300]);
    expect(rows[0]!.display_name).toBe("Ada L.");
  });

  test("members leave; only the owner deletes the group", async () => {
    await db.as("authenticated", B, "delete from public.groups where id = $1", [gid]);
    expect(await db.sql("select id from public.groups")).toHaveLength(1);
    await db.as("authenticated", B, "delete from public.group_members where group_id = $1", [gid]);
    expect(await db.as("authenticated", B, "select * from public.my_groups()")).toEqual([]);
    await db.as("authenticated", A, "delete from public.groups where id = $1", [gid]);
    expect(await db.sql("select id from public.groups")).toHaveLength(0);
    expect(await db.sql("select * from public.group_members")).toHaveLength(0);
  });

  test("owners are limited to 10 groups", async () => {
    for (let i = 0; i < 10; i++) await db.as("authenticated", C, "select * from public.create_group($1)", [`Group ${i}`]);
    await expect(db.as("authenticated", C, "select * from public.create_group('One more')")).rejects.toThrow(
      /up to 10/,
    );
    await expect(db.as("authenticated", B, "select * from public.create_group('<script>')")).rejects.toThrow(
      /check constraint/,
    );
  });
});

describe("leaderboards", () => {
  test("daily: ranked by points, ties share a rank, anonymous players hidden from others", async () => {
    const rows = await db.as<{ rank: number; display_name: string; points: number; is_me: boolean }>(
      "authenticated",
      B,
      "select rank::int, display_name, points, is_me from public.leaderboard_daily()",
    );
    expect(rows.map((r) => [r.rank, r.points, r.is_me])).toEqual([
      [1, 400, false],
      [2, 300, true],
      [2, 300, false],
    ]);
    expect(rows[2]!.display_name).toMatch(/^Engineer [0-9A-F]{4}$/);
  });

  test("daily: an anonymous caller sees their own row", async () => {
    const rows = await db.as<{ rank: number; is_me: boolean }>(
      "authenticated",
      ANON,
      "select rank::int, is_me from public.leaderboard_daily()",
    );
    expect(rows[0]).toEqual({ rank: 1, is_me: true });
    expect(rows).toHaveLength(4);
  });

  test("daily: limit keeps the caller's row", async () => {
    const rows = await db.as<{ points: number; is_me: boolean }>(
      "authenticated",
      C,
      "select points, is_me from public.leaderboard_daily(null, null, 1)",
    );
    expect(rows).toEqual([
      { points: 400, is_me: false },
      { points: 300, is_me: true },
    ]);
  });

  test("daily is readable signed out (no is_me)", async () => {
    const rows = await db.as<{ is_me: boolean }>("anon", null, "select is_me from public.leaderboard_daily()");
    expect(rows).toHaveLength(3);
    expect(rows.map((r) => r.is_me)).toEqual([false, false, false]);
  });

  test("all-time sums points across dailies", async () => {
    await result(B, await daysAgo(1), 250);
    await result(B, await daysAgo(2), 100);
    const rows = await db.as<{ display_name: string; total_points: number; dailies: number; best: number }>(
      "anon",
      null,
      "select display_name, total_points::int, dailies::int, best from public.leaderboard_alltime()",
    );
    expect(rows.map((r) => [r.total_points, r.dailies, r.best])).toEqual([
      [650, 3, 300],
      [400, 1, 400],
      [300, 1, 300],
    ]);
  });

  test("streaks: current run ends today or yesterday; longest kept", async () => {
    // C: a 3-day run long ago, then played today only
    for (const n of [10, 11, 12]) await result(C, await daysAgo(n), 50);
    // A: played yesterday and the day before, not today -> current 2 (A already has today: remove it first)
    await db.sql("delete from public.daily_results where user_id = $1", [A]);
    for (const n of [1, 2]) await result(A, await daysAgo(n), 60);
    const rows = await db.as<{ current_streak: number; longest_streak: number; is_me: boolean }>(
      "authenticated",
      C,
      "select current_streak::int, longest_streak::int, is_me from public.leaderboard_streaks()",
    );
    expect(rows.map((r) => [r.current_streak, r.longest_streak, r.is_me])).toEqual([
      [3, 3, false], // B: today, -1, -2
      [2, 2, false], // A: -1, -2
      [1, 3, true], // C: today; longest 3
    ]);
  });
});

describe("judge tables", () => {
  test("clients cannot read the cache or usage, nor call judge_take", async () => {
    await expect(db.as("authenticated", A, "select * from public.judge_cache")).rejects.toThrow(/permission denied/);
    await expect(db.as("authenticated", A, "select * from public.judge_usage")).rejects.toThrow(/permission denied/);
    await expect(
      db.as("authenticated", A, "select public.judge_take($1, now()::date, 100)", [A]),
    ).rejects.toThrow(/permission denied/);
  });

  test("judge_take counts calls atomically up to the limit", async () => {
    const take = async () =>
      (
        await db.as<{ ok: boolean }>("service_role", null, "select public.judge_take($1, '2026-12-15', 3) as ok", [A])
      )[0]!.ok;
    expect([await take(), await take(), await take(), await take()]).toEqual([true, true, true, false]);
    expect(await db.sql("select calls from public.judge_usage")).toEqual([{ calls: 3 }]);
  });
});
