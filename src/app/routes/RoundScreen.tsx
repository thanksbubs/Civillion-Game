import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { SECONDS_PER_PROMPT, TIERS, feetFor, fmtInt, pointsFor } from "../../engine/scoring.ts";
import { topicInfo } from "../../engine/topics.ts";
import { Pips } from "../components/Pips.tsx";
import { Timer } from "../components/Timer.tsx";
import { TierBadge } from "../components/TierBadge.tsx";
import { FLOOR_FT, Scene, useSceneLayout, useSize, type SceneMode } from "../components/Scene.tsx";
import { playBuild, playMilestone } from "../lib/sound.ts";
import { buildMs, floorsFor } from "../lib/buildTiming.ts";
import { useNow } from "../hooks/useNow.ts";
import { useRound, type Outcome } from "../hooks/useRound.ts";
import { MILESTONES } from "../lib/content.ts";
import { syncSoon } from "../lib/sync.ts";
import type { RevealPrompt, RoundBackend, RoundPrompt } from "../lib/round.ts";
import { useReveals } from "../state/reveals.ts";
import { useStats, type Mode, type RoundRecord } from "../state/stats.ts";
import { useVisibleHeight } from "../hooks/useKeyboardInset.ts";

const DIFF_LABEL = { intro: "Intro", fe: "FE level", practitioner: "Practitioner" } as const;

export function RoundScreen({
  mode,
  title,
  load,
  dateKey,
  dailyNo,
}: {
  mode: Mode;
  title: string;
  load: () => Promise<RoundBackend>;
  dateKey: string;
  dailyNo?: number;
}) {
  const navigate = useNavigate();
  const addRound = useStats((s) => s.addRound);
  const putReveal = useReveals((s) => s.put);
  const stage = useRef<HTMLDivElement>(null);
  const hud = useRef<HTMLDivElement>(null);

  const onFinish = useCallback(
    (outs: Outcome[], prompts: RoundPrompt[], reveal: RevealPrompt[], backend: RoundBackend) => {
      // A server daily knows its own day and number (they win over the client's clock).
      const day = backend.info?.dateKey ?? dateKey;
      const no = backend.info?.dailyNo ?? dailyNo;
      const id = mode === "daily" ? `daily-${day}` : `${mode}-${Date.now().toString(36)}`;
      const rec: RoundRecord = {
        id,
        mode,
        dateKey: day,
        ...(no ? { dailyNo: no } : {}),
        ranked: backend.ranked,
        at: Date.now(),
        points: outs.reduce((n, o) => n + pointsFor(o.tier), 0),
        items: prompts.map((p, i) => ({
          promptId: p.id,
          topic: p.topic,
          fe: p.fe,
          typed: outs[i]?.typed ?? null,
          answerName: outs[i]?.name ?? null,
          tier: outs[i]?.tier ?? null,
          points: pointsFor(outs[i]?.tier ?? null),
          ...(outs[i]?.judged ? { judged: true } : {}),
        })),
      };
      addRound(rec);
      putReveal(id, reveal, mode === "daily" ? day : undefined);
      void syncSoon();
      navigate(`/results/${id}`, { replace: true });
    },
    [mode, dateKey, dailyNo, addRound, putReveal, navigate],
  );

  const r = useRound(load, onFinish);
  const now = useNow(100, r.status === "playing");
  // Draft text is tied to the prompt it was typed for, so it clears itself on the next prompt.
  const [draft, setDraft] = useState({ idx: -1, value: "" });
  const text = draft.idx === r.idx ? draft.value : "";
  const setText = (value: string) => setDraft({ idx: r.idx, value });
  const input = useRef<HTMLInputElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const prompt = r.prompts[r.idx];
  const outcome = r.outcomes[r.idx];
  const visibleH = useVisibleHeight();
  const size = useSize(stage);
  const hudSize = useSize(hud);
  const towerFt = feetFor(r.points);
  const phase: SceneMode = r.status === "revealing" ? "build" : "answer";
  const shownTier = r.status === "revealing" ? (outcome?.tier ?? null) : null;
  const ms = buildMs(floorsFor(shownTier));
  const layout = useSceneLayout(size, towerFt, MILESTONES, phase, hudSize.h + 24, 0.5, false, ms);

  useEffect(() => {
    if (r.status === "playing") input.current?.focus();
  }, [r.status, r.idx]);
  useEffect(() => {
    if (r.status === "revealing") nextBtn.current?.focus();
  }, [r.status]);
  // Sound (off unless turned on in Settings; useRound plays the tier chime): floors clanking up, a chime
  // when the tower passes a landmark.
  const revealed = r.status === "revealing" ? r.idx : -1;
  useEffect(() => {
    if (revealed < 0) return;
    const tier = r.outcomes[revealed]?.tier;
    if (tier == null) return;
    const gained = feetFor(pointsFor(tier));
    playBuild(gained / FLOOR_FT, ms);
    if (MILESTONES.some((m) => m.ft > towerFt - gained && m.ft <= towerFt)) playMilestone(ms / 1000);
    // only when a prompt is revealed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await r.submit(text);
    if (res && res.kind !== "match") input.current?.select();
  };

  const tierInfo = outcome?.tier != null ? TIERS[outcome.tier] : null;
  const total = r.total || 7;
  const stageStyle = visibleH ? ({ "--vvh": `${visibleH}px` } as CSSProperties) : undefined;

  const next = (
    <button ref={nextBtn} type="button" className="btn btn-primary btn-lg" onClick={r.next} data-testid="next">
      {r.idx + 1 < total ? "Next prompt" : "See results"}
    </button>
  );

  let panel: ReactNode = null;
  if (r.status === "loading")
    panel = (
      <div className="qbox" role="status">
        <p className="qbox-wait">Pouring the foundation…</p>
      </div>
    );
  else if (r.status === "error")
    panel = (
      <div className="qbox" role="alert">
        <h1 className="prompt-text">Site shut down</h1>
        <p>{r.error}</p>
        <button className="btn btn-primary" onClick={() => location.reload()}>
          Try again
        </button>
      </div>
    );
  else if (prompt && (r.status === "playing" || r.status === "finishing"))
    panel = (
      <section className="qbox" aria-labelledby="prompt-text">
        <Timer deadline={r.deadline} total={SECONDS_PER_PROMPT} now={now} running={r.status === "playing"} />
        <p className="qbox-meta">
          <span data-testid="prompt-topic">{topicInfo(prompt.topic).name}</span>
          <span aria-hidden="true"> · </span>
          <span>{DIFF_LABEL[prompt.difficulty]}</span>
        </p>
        <h1 id="prompt-text" className="prompt-text">
          {prompt.text}
        </h1>
        <form className="answer-form" onSubmit={onSubmit} autoComplete="off">
          <label htmlFor="answer" className="sr-only">
            Your answer
          </label>
          <input
            id="answer"
            ref={input}
            className={`input ${r.feedback ? "shake-" + (r.feedback.n % 2) : ""}`}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Your answer"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            maxLength={80}
            aria-describedby="feedback"
            disabled={r.status !== "playing"}
          />
          <button type="submit" className="btn btn-primary" disabled={r.busy || r.status !== "playing"}>
            Submit
          </button>
        </form>
        <p
          id="feedback"
          className={`feedback ${r.feedback ? "show" : ""}`}
          aria-live="assertive"
          key={r.feedback?.n ?? 0}
        >
          {r.status === "playing" ? (r.feedback?.text ?? "") : ""}
        </p>
        <div className="qbox-foot">
          <span>One answer. Rarer scores more.</span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={r.skip} aria-label="Skip this prompt">
            Skip
          </button>
        </div>
      </section>
    );
  else if (prompt && r.status === "revealing") {
    const t = outcome?.tier;
    const boardStyle = {
      ...(layout.narrow
        ? { top: `${layout.topInset - 8}px` }
        : {
            left: `${layout.towerCx + layout.bw / 2 + 56}px`,
            top: `${Math.round(Math.min(Math.max(layout.topY - 40, layout.topInset), layout.h - 320))}px`,
          }),
    } as CSSProperties;
    panel = (
      <>
        {/* the question box lifts away as the floors go up */}
        <div className="qbox qbox-out" aria-hidden="true" inert>
          <p className="qbox-meta">{topicInfo(prompt.topic).name}</p>
          <p className="prompt-text">{prompt.text}</p>
        </div>
        <section
          className={`board ${t != null ? `tier-${t}` : "board-miss"}`}
          style={boardStyle}
          data-testid="reveal"
          aria-labelledby="prompt-text"
        >
          <h1 id="prompt-text" className="sr-only">
            {prompt.text}
          </h1>
          {outcome && t != null && tierInfo ? (
            <>
              {/* counts in the same floor-by-floor steps as the height */}
              <div className="board-pts">
                +
                {fmtInt(
                  layout.rising
                    ? Math.max(
                        0,
                        Math.min(tierInfo.points, Math.round((layout.shownFt - towerFt) / 4) + tierInfo.points),
                      )
                    : tierInfo.points,
                )}
              </div>
              <TierBadge tier={t} showPoints={false} />
              <p className="board-ans" data-testid="reveal-answer">
                <strong>{outcome.name}</strong>
                {outcome.typed && outcome.typed.toLowerCase() !== outcome.name?.toLowerCase() && (
                  <span> (you typed “{outcome.typed}”)</span>
                )}
              </p>
              <p className="board-blurb">{tierInfo.blurb}</p>
            </>
          ) : (
            <>
              <TierBadge tier={null} missLabel="Time’s up" />
              <p className="board-blurb">No floors this prompt. You’ll see every answer at the end.</p>
            </>
          )}
          {!layout.narrow && next}
        </section>
        {layout.narrow && <div className="stage-foot">{next}</div>}
        <p className="sr-only" aria-live="assertive">
          {outcome && t != null && tierInfo
            ? `${outcome.name}: ${tierInfo.name}, ${tierInfo.points} points.`
            : "Time's up."}
        </p>
      </>
    );
  }

  return (
    <div
      ref={stage}
      className={`stage ${visibleH ? "stage-kb" : ""}`}
      data-phase={phase}
      data-status={r.status}
      data-urgent={r.status === "playing" && r.deadline - now <= 5000 ? "" : undefined}
      style={stageStyle}
    >
      <Scene
        layout={layout}
        milestones={MILESTONES}
        mode={phase}
        dusk={total > 1 ? r.idx / (total - 1) : 0}
        celebrate={shownTier}
      />
      <div className="hud" ref={hud}>
        <div className="hud-row">
          <div className="hud-where">
            <span className="hud-mode">{title}</span>
            <span>
              Prompt {Math.min(r.idx + 1, total)} of {total}
            </span>
          </div>
          <div className="hud-height" aria-label={`${fmtInt(towerFt)} feet, ${fmtInt(r.points)} points`}>
            <span className="hud-ft">
              {fmtInt(layout.shownFt)}
              <small>ft</small>
            </span>
            <span className="hud-pts">
              {fmtInt(layout.rising ? Math.min(r.points, Math.round(layout.shownFt / 4)) : r.points)} pts
            </span>
          </div>
        </div>
        <Pips results={r.outcomes.map((o) => (o ? o.tier : undefined))} current={r.idx} total={total} />
      </div>
      {panel}
    </div>
  );
}
