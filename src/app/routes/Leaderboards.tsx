import { PageStage } from "../components/PageStage.tsx";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { addDays, dailyNumber, dateKey, isDateKey } from "../../engine/dates.ts";
import { MISS_SQUARE, TIERS, feetFor, fmtInt } from "../../engine/scoring.ts";
import { BACKEND_ENABLED, DAILY_EPOCH } from "../lib/config.ts";
import { ensureSession, getSupabase, hasStoredSession } from "../lib/supabase.ts";
import { startAccount, useAccount } from "../state/account.ts";
import { Icon } from "../components/Icon.tsx";
import { Tabs } from "../components/Tabs.tsx";

type Board = "daily" | "alltime" | "streaks";
interface Group {
  id: string;
  code: string;
  name: string;
  members: number;
  is_owner: boolean;
}
interface Row {
  rank: number;
  display_name: string;
  is_me: boolean;
  points?: number;
  tiers?: number[];
  total_points?: number;
  dailies?: number;
  best?: number;
  current_streak?: number;
  longest_streak?: number;
}

const squares = (tiers: number[] = []) => tiers.map((t) => (t < 0 ? MISS_SQUARE : TIERS[t]!.square)).join("");

function friendly(e: unknown): string {
  const m = (e as { message?: string })?.message ?? "";
  if (/fetch|network|Failed to/i.test(m)) return "Couldn't reach the leaderboard. Check your connection.";
  return m || "Something went wrong.";
}

export function Leaderboards() {
  if (!BACKEND_ENABLED)
    return (
      <PageStage title="Leaderboards" narrow>
        <div className="card center stack">
          <p className="muted">This copy of Civillion runs offline only, so there are no shared leaderboards.</p>
          <Link className="btn btn-primary" to="/">
            Back home
          </Link>
        </div>
      </PageStage>
    );
  return <LeaderboardsOnline />;
}

function LeaderboardsOnline() {
  const today = dateKey();
  const [board, setBoard] = useState<Board>("daily");
  const [day, setDay] = useState(today);
  const [scope, setScope] = useState<string>("");
  const [result, setResult] = useState<{ key: string; rows: Row[] | null; error: string }>({
    key: "",
    rows: null,
    error: "",
  });
  const [groups, setGroups] = useState<Group[]>([]);
  const user = useAccount((s) => s.user);

  useEffect(() => {
    if (hasStoredSession()) void startAccount();
  }, []);

  const [groupsRev, setGroupsRev] = useState(0);
  const loadGroups = useCallback(async () => setGroupsRev((n) => n + 1), []);
  useEffect(() => {
    let alive = true;
    if (!hasStoredSession()) return;
    (async () => {
      const c = await getSupabase();
      const { data, error: e } = await c.rpc("my_groups");
      if (alive && !e) setGroups((data as Group[]) ?? []);
    })().catch(() => {});
    return () => {
      alive = false;
    };
  }, [groupsRev, user?.id]);

  const key = `${board}|${day}|${scope}|${user?.id ?? ""}`;
  useEffect(() => {
    let alive = true;
    (async () => {
      const c = await getSupabase();
      const group = scope || null;
      const { data, error: e } =
        board === "daily"
          ? await c.rpc("leaderboard_daily", { p_date: day, p_group: group })
          : board === "alltime"
            ? await c.rpc("leaderboard_alltime", { p_group: group })
            : await c.rpc("leaderboard_streaks", { p_group: group });
      if (!alive) return;
      if (e) throw e;
      setResult({ key, rows: (data as Row[]) ?? [], error: "" });
    })().catch((e) => alive && setResult({ key, rows: null, error: friendly(e) }));
    return () => {
      alive = false;
    };
  }, [board, day, scope, key]);
  const rows = result.key === key ? result.rows : null;
  const error = result.key === key ? result.error : "";

  const scopeName = scope ? (groups.find((g) => g.id === scope)?.name ?? "Group") : "Everyone";
  const me = rows?.find((r) => r.is_me);
  const guest = !user || user.anonymous;

  return (
    <PageStage title="Leaderboards">
      <div className="stack">
        <div className="lb-controls">
          <label className="lb-scope">
            <span className="field-label">Showing</span>
            <select className="input" data-testid="lb-scope" value={scope} onChange={(e) => setScope(e.target.value)}>
              <option value="">Everyone</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <Tabs
          label="Leaderboard"
          tabs={
            [
              ["daily", "Daily"],
              ["alltime", "All-time"],
              ["streaks", "Streaks"],
            ] as const
          }
          value={board}
          onChange={setBoard}
        >
          <section className="card stack">
            <div className="row lb-head">
              <h2>
                {board === "daily"
                  ? day === today
                    ? "Today’s daily"
                    : `Daily #${dailyNumber(day, DAILY_EPOCH)}`
                  : board === "alltime"
                    ? "Total height climbed"
                    : "Daily streaks"}
                <span className="lb-scope-name">· {scopeName}</span>
              </h2>
              {board === "daily" && (
                <div className="row lb-days">
                  <button
                    className="btn btn-sm lb-day-btn"
                    type="button"
                    onClick={() => setDay(addDays(day, -1))}
                    disabled={day <= DAILY_EPOCH}
                    aria-label="Previous day"
                  >
                    <Icon name="back" size={18} />
                  </button>
                  <input
                    className="input lb-date"
                    type="date"
                    aria-label="Day"
                    value={day}
                    min={DAILY_EPOCH}
                    max={today}
                    onChange={(e) => isDateKey(e.target.value) && e.target.value <= today && setDay(e.target.value)}
                  />
                  <button
                    className="btn btn-sm lb-day-btn"
                    type="button"
                    onClick={() => setDay(addDays(day, 1))}
                    disabled={day >= today}
                    aria-label="Next day"
                  >
                    <Icon name="arrow" size={18} />
                  </button>
                </div>
              )}
            </div>
            {error ? (
              <p role="alert">{error}</p>
            ) : !rows ? (
              <p className="muted" aria-live="polite">
                Loading…
              </p>
            ) : !rows.length ? (
              <p className="muted">
                {board === "daily" && day === today ? "No ranked scores yet today. " : "Nothing here yet. "}
                {board !== "streaks" && day === today && <Link to="/daily">Play the daily</Link>}
              </p>
            ) : (
              <table className="lb-table" data-testid="lb-table">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Player</th>
                    {board === "daily" && (
                      <th scope="col" className="lb-sq-col">
                        Answers
                      </th>
                    )}
                    {board === "streaks" ? (
                      <>
                        <th scope="col" className="num">
                          Current
                        </th>
                        <th scope="col" className="num">
                          Best
                        </th>
                      </>
                    ) : (
                      <th scope="col" className="num">
                        Height
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr
                      key={i}
                      className={r.is_me ? "me" : undefined}
                      aria-current={r.is_me ? "true" : undefined}
                      data-testid={r.is_me ? "lb-me" : "lb-row"}
                    >
                      <td className="mono">{r.rank}</td>
                      <th scope="row">
                        {r.display_name}
                        {r.is_me && <span className="badge">You</span>}
                      </th>
                      {board === "daily" && (
                        <td
                          className="lb-sq"
                          aria-label={`${(r.tiers ?? []).filter((t) => t >= 0).length} of ${(r.tiers ?? []).length} answered`}
                        >
                          {squares(r.tiers)}
                        </td>
                      )}
                      {board === "daily" && <td className="num mono">{fmtInt(feetFor(r.points ?? 0))} ft</td>}
                      {board === "alltime" && (
                        <td className="num mono">
                          {fmtInt(feetFor(r.total_points ?? 0))} ft
                          <span className="muted small">
                            {" "}
                            · {r.dailies} {r.dailies === 1 ? "day" : "days"}
                          </span>
                        </td>
                      )}
                      {board === "streaks" && (
                        <>
                          <td className="num mono">{r.current_streak}</td>
                          <td className="num mono">{r.longest_streak}</td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {guest && (
              <p className="small muted">
                {me ? "You’re playing as a guest, so only you see your row. " : "Guests aren’t listed publicly. "}
                <Link to="/account">Sign in</Link> to appear on the leaderboards and keep your streak on every device.
              </p>
            )}
          </section>
        </Tabs>

        <GroupsCard groups={groups} reload={loadGroups} onPick={(id) => setScope(id)} />
      </div>
    </PageStage>
  );
}

function GroupsCard({
  groups,
  reload,
  onPick,
}: {
  groups: Group[];
  reload: () => Promise<void>;
  onPick: (id: string) => void;
}) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<string>) => {
    setBusy(true);
    setMsg("");
    try {
      setMsg(await fn());
      await reload();
    } catch (e) {
      setMsg(friendly(e));
    } finally {
      setBusy(false);
    }
  };

  const create = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      const c = await ensureSession();
      void startAccount();
      const { data, error } = await c
        .rpc("create_group", { p_name: name.trim() })
        .single<{ id: string; code: string }>();
      if (error)
        throw new Error(
          /check constraint/.test(error.message) ? "Use 2–40 letters, numbers or spaces." : error.message,
        );
      setName("");
      onPick(data.id);
      return `Created. Share the code ${data.code} with your group.`;
    });
  };
  const join = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      const c = await ensureSession();
      void startAccount();
      const { data, error } = await c.rpc("join_group", { p_code: code.trim() }).single<{ id: string; name: string }>();
      if (error) throw error;
      setCode("");
      onPick(data.id);
      return `Joined ${data.name}.`;
    });
  };
  const leave = (g: Group) =>
    void run(async () => {
      const verb = g.is_owner ? "Delete" : "Leave";
      if (!confirm(`${verb} “${g.name}”?${g.is_owner ? " This removes it for every member." : ""}`)) return "";
      const c = await getSupabase();
      const { data: s } = await c.auth.getSession();
      const q = g.is_owner
        ? c.from("groups").delete().eq("id", g.id)
        : c.from("group_members").delete().eq("group_id", g.id).eq("user_id", s.session!.user.id);
      const { error } = await q;
      if (error) throw error;
      onPick("");
      return g.is_owner ? "Group deleted." : "You left the group.";
    });

  return (
    <section className="card stack" aria-labelledby="groups-h">
      <h2 id="groups-h">Private groups</h2>
      <p className="small muted">Compete with your class, office or study group. Anyone with the code can join.</p>
      {groups.length > 0 && (
        <ul className="group-list" data-testid="group-list">
          {groups.map((g) => (
            <li key={g.id} className="row">
              <button type="button" className="link-btn" onClick={() => onPick(g.id)}>
                {g.name}
              </button>
              <span className="muted small">
                {g.members} {g.members === 1 ? "member" : "members"}
              </span>
              <span
                className="mono group-code"
                data-testid="group-code"
                aria-label={`Join code ${g.code.split("").join(" ")}`}
              >
                {g.code}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => void navigator.clipboard?.writeText(g.code).then(() => setMsg(`Copied ${g.code}.`))}
              >
                Copy code
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => leave(g)} disabled={busy}>
                {g.is_owner ? "Delete" : "Leave"}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="group-forms">
        <form className="row" onSubmit={create}>
          <label className="grow">
            <span className="legend">New group</span>
            <input
              className="input"
              value={name}
              maxLength={40}
              onChange={(e) => setName(e.target.value)}
              placeholder="Thursday study group"
              required
              minLength={2}
            />
          </label>
          <button className="btn" disabled={busy || name.trim().length < 2}>
            Create
          </button>
        </form>
        <form className="row" onSubmit={join}>
          <label className="grow">
            <span className="legend">Join with a code</span>
            <input
              className="input mono"
              value={code}
              maxLength={6}
              onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
              placeholder="ABC234"
              required
              minLength={6}
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <button className="btn" disabled={busy || code.length !== 6}>
            Join
          </button>
        </form>
      </div>
      <p className="small" role="status" aria-live="polite">
        {msg}
      </p>
    </section>
  );
}
