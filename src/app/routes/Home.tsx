import { Suspense, lazy, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Link } from "react-router-dom";
import { dailyNumber, dateKey, msUntilNextDay } from "../../engine/dates.ts";
import { FE_SPEC_LABEL } from "../../engine/fe.ts";
import { feetFor, fmtInt } from "../../engine/scoring.ts";
import { Icon } from "../components/Icon.tsx";
import { Scene, useSceneLayout, useSize } from "../components/Scene.tsx";
import { TopicPicker, resolveTopics } from "../components/TopicPicker.tsx";
import { useNow } from "../hooks/useNow.ts";
import { DAILY_EPOCH } from "../lib/config.ts";
import { LIVE_PROMPTS, MILESTONES, TOPICS_WITH_CONTENT } from "../lib/summary.ts";
import { useSettings } from "../state/settings.ts";
import { dailyRecord, streaks, useStats } from "../state/stats.ts";

// below the fold, so it loads after first paint and stays out of the initial bundle
const Blueprint = lazy(() => import("../components/Blueprint.tsx").then((m) => ({ default: m.Blueprint })));

const hms = (ms: number) =>
  [Math.floor(ms / 3.6e6), Math.floor((ms % 3.6e6) / 6e4), Math.floor((ms % 6e4) / 1000)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

export function Home() {
  const daily = useRef<HTMLDivElement>(null);
  const dailyBottom = useBottom(daily);
  const now = useNow(1000);
  const today = dateKey(now);
  const no = dailyNumber(today, DAILY_EPOCH);
  const rounds = useStats((s) => s.rounds);
  const played = dailyRecord(rounds, today);
  const { current } = streaks(rounds, today);
  const sel = useSettings((s) => s.practiceTopics);
  const set = useSettings((s) => s.set);
  const available = TOPICS_WITH_CONTENT;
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
        <HomeScene ft={siteFt} done={!!played} inset={dailyBottom} />
        <div className="home-daily" ref={daily}>
          <p className="home-kicker">{started ? `Daily #${no} for ${nice}` : `Daily #1 opens ${DAILY_EPOCH}`}</p>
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
              Seven prompts, 25 seconds each. Common answers lay a floor; deep cuts top out a skyscraper.{" "}
              <span className="home-sub-more">
                One attempt, the same prompts for everyone, new at midnight Eastern.
              </span>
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
                  Play Daily #{no}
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

      <div className="home-lower">
        <Suspense fallback={null}>
          <Blueprint />
        </Suspense>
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
            {fmtInt(LIVE_PROMPTS)} prompts across {available.length} topics.{" "}
            <Link to="/how-to-play">How to play</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/** The stage behind the daily panel. Below 900 px the panel sits on top, so the tower is drawn under it (`inset`). */
function HomeScene({ ft, done, inset }: { ft: number; done: boolean; inset: number }) {
  const box = useRef<HTMLDivElement>(null);
  const size = useSize(box);
  const wide = size.w >= 900;
  const layout = useSceneLayout(
    size,
    ft,
    MILESTONES,
    done ? "done" : "build",
    wide ? 24 : inset + 40,
    wide ? 0.68 : 0.5,
  );
  return (
    <div className="home-scene" ref={box}>
      <Scene layout={layout} milestones={MILESTONES} mode={done ? "done" : "build"} datums={false} />
    </div>
  );
}

/** Where an element's bottom edge sits inside its offset parent, kept current as it resizes. */
function useBottom(ref: RefObject<HTMLElement | null>): number {
  const [bottom, setBottom] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setBottom(el.offsetTop + el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return bottom;
}
