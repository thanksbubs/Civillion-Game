import { useRef } from "react";
import { Link } from "react-router-dom";
import { dailyNumber, dateKey, msUntilNextDay } from "../../engine/dates.ts";
import { FE_SPEC_LABEL } from "../../engine/fe.ts";
import { feetFor, fmtInt } from "../../engine/scoring.ts";
import { Icon } from "../components/Icon.tsx";
import { Scene, useSceneLayout, useSize } from "../components/Scene.tsx";
import { TopicPicker, resolveTopics } from "../components/TopicPicker.tsx";
import { useNow } from "../hooks/useNow.ts";
import { DAILY_EPOCH } from "../lib/config.ts";
import { MILESTONES, PROMPT_INDEX, topicsWithContent } from "../lib/content.ts";
import { useSettings } from "../state/settings.ts";
import { dailyRecord, streaks, useStats } from "../state/stats.ts";

const hms = (ms: number) =>
  [Math.floor(ms / 3.6e6), Math.floor((ms % 3.6e6) / 6e4), Math.floor((ms % 6e4) / 1000)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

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

  const ft = played ? feetFor(played.points) : 0;
  // The site shows today's tower once played, otherwise the last tower you built (or an empty lot).
  const last = rounds[rounds.length - 1];
  const siteFt = played ? ft : last ? feetFor(last.points) : 0;
  const nice = new Date(`${today}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="home">
      <section className="home-stage" aria-labelledby="home-h">
        <HomeScene ft={siteFt} done={!!played} />
        <div className="home-daily">
          <p className="home-kicker">{started ? `Daily #${no} · ${nice}` : `Daily #1 opens ${DAILY_EPOCH}`}</p>
          <h1 id="home-h" className="home-title">
            Name the answer nobody else thinks of.
          </h1>
          {played ? (
            <p>
              You built <strong>{fmtInt(ft)} ft</strong> today. Next daily in{" "}
              <strong className="mono">{hms(msUntilNextDay(now))}</strong>.
            </p>
          ) : (
            <p className="home-sub">
              Seven prompts, 25 seconds each. Common answers lay a floor; deep cuts top out a skyscraper. One attempt,
              the same prompts for everyone, new at midnight Eastern.
            </p>
          )}
          <div className="home-actions">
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
            {current > 0 && (
              <p className="streak" aria-label={`${current} day streak`}>
                <Icon name="flame" /> <strong>{current}</strong> day streak
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="wrap home-modes">
        <h2 className="home-modes-h">More ways to play</h2>
        <ul className="modes">
          <li className="mode-row" id="practice">
            <div className="mode-text">
              <h3 id="practice-h">Practice</h3>
              <p>Unlimited rounds on the topics you pick. Works offline.</p>
            </div>
            <div className="mode-go">
              {chosen.length ? (
                <Link className="btn btn-primary" to="/practice">
                  Start practice
                </Link>
              ) : (
                <button className="btn btn-primary" disabled>
                  Pick a topic to start
                </button>
              )}
            </div>
            <div className="mode-extra">
              <TopicPicker
                value={sel}
                onChange={(v) => set({ practiceTopics: v })}
                available={available}
                label="Practice topics"
              />
            </div>
          </li>
          <li className="mode-row">
            <div className="mode-text">
              <h3 id="fe-mode-h">FE Exam Mode</h3>
              <p>Prompts drawn in proportion to the {FE_SPEC_LABEL}. Ends with a weak-areas report.</p>
            </div>
            <div className="mode-go">
              <Link className="btn" to="/fe">
                Start FE round
              </Link>
            </div>
          </li>
          <li className="mode-row">
            <div className="mode-text">
              <h3 id="party-h">Hard Hat Party</h3>
              <p>
                Take turns on one prompt, on one screen or online. Three hard hats each; last engineer standing wins.
              </p>
            </div>
            <div className="mode-go">
              <Link className="btn" to="/party">
                Set up a party
              </Link>
            </div>
          </li>
        </ul>
        <p className="home-foot">
          {PROMPT_INDEX.length} prompts across {available.length} topics · <Link to="/how-to-play">How to play</Link>
        </p>
      </div>
    </div>
  );
}

function HomeScene({ ft, done }: { ft: number; done: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const size = useSize(box);
  const wide = size.w >= 900;
  const layout = useSceneLayout(size, ft, MILESTONES, done ? "done" : "build", 24, wide ? 0.68 : 0.5);
  return (
    <div className="home-scene" ref={box}>
      <Scene layout={layout} milestones={MILESTONES} mode={done ? "done" : "build"} datums={false} />
    </div>
  );
}
