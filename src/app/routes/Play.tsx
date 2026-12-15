import { useCallback, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { dailyNumber, dateKey } from "../../engine/dates.ts";
import { pickFeRound } from "../../engine/fe.ts";
import { pickPracticeRound } from "../../engine/schedule.ts";
import { PROMPTS_PER_ROUND } from "../../engine/scoring.ts";
import { resolveTopics } from "../components/TopicPicker.tsx";
import { DAILY_EPOCH } from "../lib/config.ts";
import { PROMPT_INDEX, dailyPromptMetas, loadPrompts, topicsWithContent } from "../lib/content.ts";
import { dailyBackend, localJudge } from "../lib/daily.ts";
import { lazyLocalBackend } from "../lib/round.ts";
import { useSettings } from "../state/settings.ts";
import { dailyRecord, useStats } from "../state/stats.ts";
import { RoundScreen } from "./RoundScreen.tsx";

export function PlayDaily() {
  const [today] = useState(() => dateKey());
  const no = dailyNumber(today, DAILY_EPOCH);
  const played = useStats((s) => dailyRecord(s.rounds, today));
  const [metas] = useState(() => dailyPromptMetas(today));
  const load = useCallback(() => dailyBackend(today, metas), [today, metas]);
  if (played) return <Navigate to={`/results/${played.id}`} replace />;
  if (!metas.length)
    return (
      <div className="card center">
        <h1>Daily challenges start {DAILY_EPOCH}</h1>
        <Link className="btn btn-primary" to="/practice">
          Practice instead
        </Link>
      </div>
    );
  return <RoundScreen key={today} mode="daily" title={`Daily #${no}`} load={load} dateKey={today} dailyNo={no} />;
}

export function PlayPractice() {
  const sel = useSettings((s) => s.practiceTopics);
  const recent = useStats((s) => s.recent);
  const [metas] = useState(() => {
    const topics = resolveTopics(sel, topicsWithContent());
    if (!topics.length) return [];
    return pickPracticeRound(PROMPT_INDEX, topics, PROMPTS_PER_ROUND, Math.random, new Set(recent));
  });
  const load = useCallback(async () => lazyLocalBackend(metas, () => loadPrompts(metas.map((m) => m.id)), localJudge()), [metas]);
  if (!metas.length)
    return (
      <div className="card center">
        <h1>Pick at least one topic</h1>
        <Link className="btn btn-primary" to="/#practice">
          Choose topics
        </Link>
      </div>
    );
  return <RoundScreen mode="practice" title="Practice" load={load} dateKey={dateKey()} />;
}

export function PlayFe() {
  const recent = useStats((s) => s.recent);
  const [metas] = useState(() => pickFeRound(PROMPT_INDEX, PROMPTS_PER_ROUND, Math.random, new Set(recent)));
  const load = useCallback(async () => lazyLocalBackend(metas, () => loadPrompts(metas.map((m) => m.id)), localJudge()), [metas]);
  return <RoundScreen mode="fe" title="FE Exam Mode" load={load} dateKey={dateKey()} />;
}
