import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { SECONDS_PER_PROMPT, TIERS, feetFor, fmtInt, pointsFor } from "../../engine/scoring.ts";
import { topicInfo } from "../../engine/topics.ts";
import { Pips } from "../components/Pips.tsx";
import { Timer } from "../components/Timer.tsx";
import { TierBadge } from "../components/TierBadge.tsx";
import { Tower } from "../components/Tower.tsx";
import { useNow } from "../hooks/useNow.ts";
import { useRound, type Outcome } from "../hooks/useRound.ts";
import { MILESTONES } from "../lib/content.ts";
import { syncSoon } from "../lib/sync.ts";
import type { RevealPrompt, RoundBackend, RoundPrompt } from "../lib/round.ts";
import { useReveals } from "../state/reveals.ts";
import { useStats, type Mode, type RoundRecord } from "../state/stats.ts";
import { useMediaQuery } from "../hooks/useMediaQuery.ts";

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
  const wide = useMediaQuery("(min-width: 900px)");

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

  useEffect(() => {
    if (r.status === "playing") input.current?.focus();
  }, [r.status, r.idx]);
  useEffect(() => {
    if (r.status === "revealing") nextBtn.current?.focus();
  }, [r.status]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await r.submit(text);
    if (res && res.kind !== "match") input.current?.select();
  };

  if (r.status === "loading")
    return (
      <div className="card center" role="status">
        <p className="display">Pouring the foundation…</p>
      </div>
    );
  if (r.status === "error")
    return (
      <div className="card center" role="alert">
        <h1>Site shut down</h1>
        <p>{r.error}</p>
        <button className="btn btn-primary" onClick={() => location.reload()}>
          Try again
        </button>
      </div>
    );
  if (!prompt) return null;

  const tierInfo = outcome?.tier != null ? TIERS[outcome.tier] : null;
  const towerFt = feetFor(r.points);

  return (
    <div className="play">
      <section className="card play-main" aria-labelledby="prompt-text">
        <div className="spread play-top">
          <div>
            <div className="kicker">{title}</div>
            <div className="small muted">
              Prompt {r.idx + 1} of {r.total}
            </div>
          </div>
          <Pips results={r.outcomes.map((o) => (o ? o.tier : undefined))} current={r.idx} total={r.total} />
        </div>
        <Timer deadline={r.deadline} total={SECONDS_PER_PROMPT} now={now} running={r.status === "playing"} />
        <div className="row prompt-meta">
          <span className="tag" data-testid="prompt-topic">
            {topicInfo(prompt.topic).name}
          </span>
          <span className="tag tag-quiet">{DIFF_LABEL[prompt.difficulty]}</span>
        </div>
        <h1 id="prompt-text" className="prompt-text">
          {prompt.text}
        </h1>

        {r.status === "playing" || r.status === "finishing" ? (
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
              placeholder="Type any valid answer…"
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
        ) : (
          <div
            className={`reveal ${outcome?.tier != null ? `reveal-t${outcome.tier}` : "reveal-miss"}`}
            data-testid="reveal"
          >
            {outcome?.tier != null && tierInfo ? (
              <>
                <TierBadge tier={outcome.tier} showPoints={false} className="reveal-badge" />
                <div className="reveal-pts display">+{tierInfo.points}</div>
                <div className="reveal-ans" data-testid="reveal-answer">
                  <strong>{outcome.name}</strong>
                  {outcome.typed && outcome.typed.toLowerCase() !== outcome.name?.toLowerCase() && (
                    <span className="muted"> (you typed “{outcome.typed}”)</span>
                  )}
                </div>
                <div className="small muted">{tierInfo.blurb}</div>
              </>
            ) : (
              <>
                <TierBadge tier={null} missLabel="Time’s up" className="reveal-badge" />
                <div className="small muted">No points this prompt. You’ll see every answer at the end.</div>
              </>
            )}
            <button ref={nextBtn} type="button" className="btn btn-primary" onClick={r.next} data-testid="next">
              {r.idx + 1 < r.total ? "Next prompt" : "See results"}
            </button>
          </div>
        )}
        <p
          id="feedback"
          className={`feedback ${r.feedback ? "show" : ""}`}
          aria-live="assertive"
          key={r.feedback?.n ?? 0}
        >
          {r.status === "playing" ? (r.feedback?.text ?? "") : ""}
        </p>
        {r.status === "revealing" && (
          <p className="sr-only" aria-live="assertive">
            {outcome?.tier != null && tierInfo
              ? `${outcome.name}: ${tierInfo.name}, ${tierInfo.points} points.`
              : "Time's up."}
          </p>
        )}
        {r.status === "playing" && (
          <div className="spread small">
            <span className="muted">One answer per prompt. Rarer answers score more.</span>
            <button type="button" className="link-btn" onClick={r.skip}>
              Skip this prompt
            </button>
          </div>
        )}
      </section>

      <aside className="card play-tower" aria-label="Your tower">
        <div className="spread">
          <span className="kicker">Your tower</span>
          <span className="display tower-score">
            {fmtInt(r.points)} pts · {fmtInt(towerFt)} ft
          </span>
        </div>
        <Tower ft={towerFt} milestones={MILESTONES} height={wide ? 520 : 220} compact={!wide} />
      </aside>
    </div>
  );
}
