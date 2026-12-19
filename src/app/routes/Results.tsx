import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { dateKey, msUntilNextDay } from "../../engine/dates.ts";
import { FE_AREAS, feAreaReport, feVerdict } from "../../engine/fe.ts";
import { feetFor, fmtInt, heightVerdict } from "../../engine/scoring.ts";
import { shareText } from "../../engine/share.ts";
import { CityPanorama } from "../components/CityPanorama.tsx";
import { ReviewList, type ReviewItem } from "../components/ReviewList.tsx";
import { Toast, useToast } from "../components/Toast.tsx";
import { Pips } from "../components/Pips.tsx";
import { Scene, useSceneLayout, useSize } from "../components/Scene.tsx";
import { useNow } from "../hooks/useNow.ts";
import { BACKEND_ENABLED, SITE_URL } from "../lib/config.ts";
import { MILESTONES, loadPrompts } from "../lib/content.ts";
import { toReveal, type RevealPrompt } from "../lib/round.ts";
import { shareOrCopy } from "../lib/share.ts";
import { playToppingOut } from "../lib/sound.ts";
import { storedDailyReveal, useReveals } from "../state/reveals.ts";
import { useStats } from "../state/stats.ts";

export function Results() {
  const { id = "" } = useParams();
  const rec = useStats((s) => s.rounds.find((r) => r.id === id));
  const mem = useReveals((s) => s.byRound[id]);
  const [reveal, setReveal] = useState<RevealPrompt[] | null>(
    () => mem ?? (rec?.mode === "daily" ? storedDailyReveal(rec.dateKey) : null),
  );
  const [toast, setToast] = useToast();
  const stage = useRef<HTMLDivElement>(null);
  const size = useSize(stage);
  const wideStage = size.w >= 900;
  const layout = useSceneLayout(size, feetFor(rec?.points ?? 0), MILESTONES, "done", 24, wideStage ? 0.34 : 0.5, true);
  const now = useNow(1000, rec?.mode === "daily");

  // the tower rises from the ground on arrival; the bell rings as the spire goes on (sound is opt-in)
  const hasTower = (rec?.points ?? 0) > 0;
  useEffect(() => {
    if (hasTower) playToppingOut();
  }, [id, hasTower]);

  useEffect(() => {
    if (reveal || !rec) return;
    loadPrompts(rec.items.map((i) => i.promptId))
      .then((ps) => setReveal(ps.map(toReveal)))
      .catch(() => setReveal([]));
  }, [rec, reveal]);

  const items: ReviewItem[] = useMemo(() => {
    if (!rec || !reveal?.length) return [];
    return rec.items
      .map((it) => ({
        prompt: reveal.find((p) => p.id === it.promptId)!,
        yourAnswer: it.answerName,
        yourTier: it.tier,
        ...(it.judged ? { judged: true } : {}),
      }))
      .filter((x) => x.prompt);
  }, [rec, reveal]);

  if (!rec)
    return (
      <div className="card center">
        <h1>Round not found</h1>
        <Link to="/" className="btn btn-primary">
          Home
        </Link>
      </div>
    );

  const ft = feetFor(rec.points);
  const verdict = heightVerdict(MILESTONES, ft);
  const title =
    rec.mode === "daily" ? `Civillion #${rec.dailyNo}` : rec.mode === "fe" ? "Civillion FE Mode" : "Civillion Practice";
  const share = shareText({ title, tiers: rec.items.map((i) => i.tier), ft, verdict, url: SITE_URL });
  const answered = rec.items.filter((i) => i.tier != null).length;
  const fe =
    rec.mode === "fe"
      ? feAreaReport(rec.items.map((i) => ({ fe: i.fe, points: i.points, missed: i.tier == null })))
      : [];
  const isToday = rec.mode === "daily" && rec.dateKey === dateKey(now);
  const left = msUntilNextDay(now);
  const hms = [Math.floor(left / 3.6e6), Math.floor((left % 3.6e6) / 6e4), Math.floor((left % 6e4) / 1000)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

  const onShare = async () => {
    const r = await shareOrCopy(share);
    setToast(
      r === "copied"
        ? "Result copied. Paste it anywhere."
        : r === "shared"
          ? "Shared."
          : "Couldn’t share. Select the text above to copy it.",
    );
  };

  const summaryStyle: CSSProperties | undefined = wideStage
    ? { left: `${layout.towerCx + layout.bw / 2 + 64}px` }
    : undefined;

  return (
    <div className="results">
      <div className="results-stage">
        <div className="results-scene" ref={stage}>
          {/* topped out: the lights run up the tower; a big round (three deep cuts' worth) gets the burst too */}
          <Scene layout={layout} milestones={MILESTONES} mode="done" celebrate={rec.points >= 350 ? 5 : 3} />
        </div>
        <section className="results-summary" style={summaryStyle} aria-labelledby="res-h">
          <p className="results-kicker">
            {rec.mode === "daily"
              ? `Daily #${rec.dailyNo}, ${rec.dateKey}`
              : rec.mode === "fe"
                ? "FE Exam Mode"
                : "Practice"}
          </p>
          <h1 id="res-h" className="results-ft">
            <span className="sr-only">Topped out at </span>
            {fmtInt(ft)}
            <span className="results-unit"> ft</span>
          </h1>
          <p className="results-verdict">{verdict}</p>
          <p className="results-meta">
            {fmtInt(rec.points)} points, {answered} of {rec.items.length} answered
            {rec.mode === "daily" && !rec.ranked && BACKEND_ENABLED && <>. Unranked: played offline.</>}
          </p>
          <Pips results={rec.items.map((i) => i.tier)} current={-1} total={rec.items.length} />
          <pre className="share-preview" aria-label="Share preview">
            {share}
          </pre>
          <div className="results-actions">
            <button className="btn btn-primary btn-lg" onClick={onShare}>
              Share result
            </button>
            {rec.mode === "practice" && (
              <Link className="btn btn-lg" to="/practice">
                Play again
              </Link>
            )}
            {rec.mode === "fe" && (
              <Link className="btn btn-lg" to="/fe">
                Another FE round
              </Link>
            )}
            <Link className="btn btn-ghost btn-lg" to="/">
              Home
            </Link>
          </div>
          {isToday && (
            <p className="results-meta" role="timer" aria-live="off">
              Next daily in <strong className="mono">{hms}</strong>
            </p>
          )}
        </section>
      </div>

      <div className="results-backdrop" aria-hidden="true">
        <CityPanorama />
      </div>
      <div className="wrap stack results-body">
        {rec.mode === "fe" && fe.length > 0 && (
          <section className="card" aria-labelledby="fe-h">
            <h2 id="fe-h">FE knowledge areas this round</h2>
            <p className="muted small">Weak = a miss or low-tier answers. Your running totals are on the Stats page.</p>
            <ul className="fe-list">
              {fe
                .slice()
                .sort((a, b) => a.points / a.prompts - b.points / b.prompts)
                .map((a) => {
                  const v = feVerdict(a);
                  return (
                    <li key={a.area} className={`fe-row fe-${v}`} data-testid="fe-row" data-verdict={v}>
                      <span>{FE_AREAS.find((x) => x.id === a.area)!.name}</span>
                      <span className="small muted">
                        {a.points} pts, {a.prompts - a.misses}/{a.prompts}
                      </span>
                      <span className={`fe-v fe-v-${v}`}>
                        {v === "weak" ? "Weak" : v === "strong" ? "Strong" : "OK"}
                      </span>
                    </li>
                  );
                })}
            </ul>
            <Link to="/stats#fe">See all FE areas</Link>
          </section>
        )}

        <section aria-labelledby="rev-h">
          <h2 id="rev-h">Every answer</h2>
          {reveal === null ? (
            <p className="muted">Loading answers…</p>
          ) : items.length ? (
            <ReviewList items={items} />
          ) : (
            <p className="muted">Answers aren’t available offline for this round.</p>
          )}
        </section>
      </div>
      <Toast message={toast} />
    </div>
  );
}
