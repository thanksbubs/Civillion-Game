import { Link } from "react-router-dom";
import { dailyNumber, dateKey, msUntilNextDay } from "../../engine/dates.ts";
import { FE_SPEC_LABEL } from "../../engine/fe.ts";
import { feetFor, fmtInt } from "../../engine/scoring.ts";
import { Icon } from "../components/Icon.tsx";
import { TopicPicker, resolveTopics } from "../components/TopicPicker.tsx";
import { useNow } from "../hooks/useNow.ts";
import { DAILY_EPOCH } from "../lib/config.ts";
import { PROMPT_INDEX, topicsWithContent } from "../lib/content.ts";
import { useSettings } from "../state/settings.ts";
import { dailyRecord, streaks, useStats } from "../state/stats.ts";

const hms = (ms: number) =>
  [Math.floor(ms / 3.6e6), Math.floor((ms % 3.6e6) / 6e4), Math.floor((ms % 6e4) / 1000)].map((n) => String(n).padStart(2, "0")).join(":");

export function Home() {
  const now = useNow(1000);
  const today = dateKey(now);
  const no = dailyNumber(today, DAILY_EPOCH);
  const rounds = useStats((s) => s.rounds);
  const played = dailyRecord(rounds, today);
  const { current } = streaks(rounds, today);
  const sel = useSettings((s) => s.practiceTopics);
  const set = useSettings((s) => s.set);
  const available = topicsWithContent();
  const chosen = resolveTopics(sel, available);
  const started = no >= 1;

  return (
    <div className="stack home">
      <section className="hero">
        <p className="kicker">A rarity game for civil engineers</p>
        <h1 className="hero-title">
          Name the answer <em>nobody else</em> thinks of.
        </h1>
        <p className="hero-sub">
          Seven prompts, 25 seconds each. Common answers lay a floor; deep cuts top out a skyscraper.
        </p>
      </section>

      <section className="card daily-card" aria-labelledby="daily-h">
        <div className="hazard" aria-hidden="true" />
        <div className="daily-body">
          <div>
            <p className="kicker">{started ? `Daily #${no} · ${today}` : `Daily #1 opens ${DAILY_EPOCH}`}</p>
            <h2 id="daily-h">Today’s Daily</h2>
            {played ? (
              <p>
                You built <strong>{fmtInt(feetFor(played.points))} ft</strong> today. Next daily in{" "}
                <strong className="mono">{hms(msUntilNextDay(now))}</strong>.
              </p>
            ) : (
              <p className="muted">One attempt. Same seven prompts for everyone, everywhere. New at midnight Eastern.</p>
            )}
          </div>
          <div className="daily-side">
            {current > 0 && (
              <p className="streak" aria-label={`${current} day streak`}>
                <Icon name="flame" /> <strong>{current}</strong> day streak
              </p>
            )}
            {started &&
              (played ? (
                <Link className="btn btn-lg" to={`/results/${played.id}`}>
                  See your results
                </Link>
              ) : (
                <Link className="btn btn-primary btn-lg" to="/daily">
                  Play Daily #{no} <Icon name="arrow" size={18} />
                </Link>
              ))}
          </div>
        </div>
      </section>

      <div className="mode-grid">
        <section className="card mode" id="practice" aria-labelledby="practice-h">
          <div className="mode-head">
            <Icon name="book" />
            <h2 id="practice-h">Practice</h2>
          </div>
          <p className="muted">Unlimited rounds on the topics you pick. Works offline.</p>
          <TopicPicker value={sel} onChange={(v) => set({ practiceTopics: v })} available={available} label="Practice topics" />
          {chosen.length ? (
            <Link className="btn btn-primary" to="/practice">
              Start practice
            </Link>
          ) : (
            <button className="btn btn-primary" disabled>
              Pick a topic to start
            </button>
          )}
        </section>

        <section className="card mode" aria-labelledby="fe-mode-h">
          <div className="mode-head">
            <Icon name="grad" />
            <h2 id="fe-mode-h">FE Exam Mode</h2>
          </div>
          <p className="muted">
            Prompts drawn in proportion to the {FE_SPEC_LABEL}. Ends with a weak-areas report.
          </p>
          <Link className="btn btn-primary" to="/fe">
            Start FE round
          </Link>
        </section>

        <section className="card mode" aria-labelledby="party-h">
          <div className="mode-head">
            <Icon name="hardhat" />
            <h2 id="party-h">Hard Hat Party</h2>
          </div>
          <p className="muted">Take turns on one prompt. Three hard hats each; last engineer standing wins.</p>
          <Link className="btn btn-primary" to="/party">
            Set up a party
          </Link>
        </section>
      </div>
      <p className="small muted center">
        {PROMPT_INDEX.length} prompts across {available.length} topics ·{" "}
        <Link to="/how-to-play">How to play</Link>
      </p>
    </div>
  );
}
