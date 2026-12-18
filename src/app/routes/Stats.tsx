import { deleteSyncedRounds } from "../lib/sync.ts";
import { hasStoredSession } from "../lib/supabase.ts";
import { Link, useNavigate } from "react-router-dom";
import { PageStage } from "../components/PageStage.tsx";
import { topicsWithContent } from "../lib/content.ts";
import { useSettings } from "../state/settings.ts";
import { dateKey } from "../../engine/dates.ts";
import { FE_AREAS, feVerdict } from "../../engine/fe.ts";
import { feetFor, fmtInt } from "../../engine/scoring.ts";
import { TOPICS } from "../../engine/topics.ts";
import type { FeArea, TopicId } from "../../engine/types.ts";
import { accuracyBy, streaks, summary, useStats, type Accuracy } from "../state/stats.ts";

function Strength({ label, a, verdict }: { label: string; a: Accuracy; verdict?: string }) {
  const pct = a.played ? Math.round((a.answered / a.played) * 100) : 0;
  const avg = a.played ? Math.round(a.points / a.played) : 0;
  return (
    <li className="strength">
      <div className="strength-head">
        <span className="strength-name">{label}</span>
        <span className="small muted">
          {pct}% answered · {avg} avg pts · {a.played} played
        </span>
        {verdict && <span className={`fe-v fe-v-${verdict}`}>{verdict}</span>}
      </div>
      <div className="bar" role="img" aria-label={`${label}: ${pct}% answered, average ${avg} points`}>
        <span style={{ width: `${Math.min(100, avg)}%` }} />
      </div>
    </li>
  );
}

export function Stats() {
  const rounds = useStats((s) => s.rounds);
  const clear = useStats((s) => s.clear);
  const today = dateKey();
  const s = summary(rounds);
  const st = streaks(rounds, today);
  const byTopic = accuracyBy<TopicId>(rounds, (i) => [i.topic]);
  const byFe = accuracyBy<FeArea>(rounds, (i) => i.fe);

  if (!rounds.length)
    return (
      <PageStage title="Your stats" narrow>
        <div className="card center stack">
          <h2>No rounds yet</h2>
          <p className="muted">Play a daily or a practice round and your study strengths show up here.</p>
          <Link className="btn btn-primary" to="/">
            Play now
          </Link>
        </div>
      </PageStage>
    );

  return (
    <PageStage title="Your stats" lede={`${s.rounds} ${s.rounds === 1 ? "round" : "rounds"} played on this device`}>
      <div className="stack">
        <StudyNext byTopic={byTopic} />
        <dl className="stat-grid">
          <div className="stat" data-testid="stat">
            <dt className="k">Current streak</dt>
            <dd className="v">{st.current}</dd>
          </div>
          <div className="stat" data-testid="stat">
            <dt className="k">Longest streak</dt>
            <dd className="v">{st.longest}</dd>
          </div>
          <div className="stat" data-testid="stat">
            <dt className="k">Best daily</dt>
            <dd className="v">{s.dailies ? `${fmtInt(feetFor(s.bestDaily))} ft` : "–"}</dd>
          </div>
          <div className="stat" data-testid="stat">
            <dt className="k">Rounds played</dt>
            <dd className="v">{s.rounds}</dd>
          </div>
          <div className="stat" data-testid="stat">
            <dt className="k">Answered</dt>
            <dd className="v">{Math.round(s.accuracy * 100)}%</dd>
          </div>
          <div className="stat" data-testid="stat">
            <dt className="k">Deep cuts (PE+)</dt>
            <dd className="v">{s.deepCuts}</dd>
          </div>
        </dl>

        <section className="card" aria-labelledby="topic-h">
          <h2 id="topic-h">Study strengths by topic</h2>
          <p className="small muted">Bar = average points per prompt (100 = always a Principal Engineer answer).</p>
          <ul className="strengths">
            {TOPICS.filter((t) => byTopic.has(t.id))
              .sort((a, b) => avg(byTopic.get(b.id)!) - avg(byTopic.get(a.id)!))
              .map((t) => (
                <Strength key={t.id} label={t.name} a={byTopic.get(t.id)!} />
              ))}
          </ul>
        </section>

        <section className="card" id="fe" aria-labelledby="fe-h">
          <h2 id="fe-h">FE Civil knowledge areas</h2>
          <ul className="strengths">
            {FE_AREAS.filter((a) => byFe.has(a.id)).map((a) => {
              const x = byFe.get(a.id)!;
              const v = feVerdict({ prompts: x.played, points: x.points, misses: x.played - x.answered });
              return (
                <Strength
                  key={a.id}
                  label={a.name}
                  a={x}
                  verdict={v === "weak" ? "Weak" : v === "strong" ? "Strong" : "OK"}
                />
              );
            })}
          </ul>
          {FE_AREAS.some((a) => !byFe.has(a.id)) && (
            <p className="small muted">
              Not yet seen:{" "}
              {FE_AREAS.filter((a) => !byFe.has(a.id))
                .map((a) => a.name)
                .join(", ")}
              .
            </p>
          )}
        </section>

        <section className="card" aria-labelledby="hist-h">
          <h2 id="hist-h">Recent rounds</h2>
          <ul className="history">
            {rounds
              .slice(-10)
              .reverse()
              .map((r) => (
                <li key={r.id}>
                  <Link to={`/results/${r.id}`}>
                    {r.mode === "daily" ? `Daily #${r.dailyNo}` : r.mode === "fe" ? "FE round" : "Practice"} ·{" "}
                    {r.dateKey}
                  </Link>
                  <span className="mono">{fmtInt(feetFor(r.points))} ft</span>
                </li>
              ))}
          </ul>
          <button
            className="btn btn-ghost btn-sm btn-flush"
            onClick={() => {
              const msg = hasStoredSession()
                ? "Erase your stats on this device and the copy saved to your account? Leaderboard results stay. This can't be undone."
                : "Erase all stats on this device? This can't be undone.";
              if (!confirm(msg)) return;
              clear();
              void deleteSyncedRounds().catch(() =>
                alert("Your stats were erased here, but the saved copy couldn't be reached. Try again online."),
              );
            }}
          >
            Reset stats
          </button>
        </section>
      </div>
    </PageStage>
  );
}
const avg = (a: Accuracy) => (a.played ? a.points / a.played : 0);

/**
 * The three topics most worth a practice round: the lowest average first, then topics not yet
 * played. One button starts a practice round on just those.
 */
function StudyNext({ byTopic }: { byTopic: Map<TopicId, Accuracy> }) {
  const navigate = useNavigate();
  const set = useSettings((st) => st.set);
  const available = new Set(topicsWithContent());
  const played = TOPICS.filter((t) => available.has(t.id) && byTopic.has(t.id))
    .map((t) => ({ t, a: byTopic.get(t.id)! }))
    .sort((x, y) => avg(x.a) - avg(y.a));
  const weak = played.filter((p) => avg(p.a) < 60);
  const unseen = TOPICS.filter((t) => available.has(t.id) && !byTopic.has(t.id));
  const picks = [
    ...weak.slice(0, 3).map(({ t, a }) => ({ t, why: `${Math.round(avg(a))} avg pts` })),
    ...unseen.map((t) => ({ t, why: "Not played yet" })),
  ].slice(0, 3);
  if (!picks.length)
    return (
      <section className="card study-next" aria-labelledby="next-h">
        <h2 id="next-h">Study this next</h2>
        <p className="muted">
          Every topic you have played averages 60 points or more. Try an FE round to test the rest.
        </p>
        <Link className="btn" to="/fe">
          Start an FE round
        </Link>
      </section>
    );
  return (
    <section className="card study-next" aria-labelledby="next-h">
      <h2 id="next-h">Study this next</h2>
      <p className="small muted">Your lowest-scoring topics, then ones you haven’t tried.</p>
      <ol className="study-list">
        {picks.map(({ t, why }) => (
          <li key={t.id}>
            <span className="study-name">{t.name}</span>
            <span className="small muted">{why}</span>
          </li>
        ))}
      </ol>
      <button
        className="btn btn-primary"
        data-testid="study-practice"
        onClick={() => {
          set({ practiceTopics: picks.map((p) => p.t.id) });
          navigate("/practice");
        }}
      >
        Practice {picks.length === 1 ? "this topic" : "these"}
      </button>
    </section>
  );
}
