import { useState } from "react";
import { TIERS } from "../../engine/scoring.ts";
import { topicInfo } from "../../engine/topics.ts";
import type { Tier } from "../../engine/types.ts";
import type { RevealPrompt } from "../lib/round.ts";
import { ListRow } from "./ListRow.tsx";
import { TierBadge } from "./TierBadge.tsx";

export interface ReviewItem {
  prompt: RevealPrompt;
  yourAnswer: string | null;
  yourTier: Tier | null;
  judged?: boolean;
}

/** Every prompt with every answer, rarest first, grouped by tier. The player's answer is highlighted. */
export function ReviewList({ items }: { items: ReviewItem[] }) {
  return (
    <ol className="review">
      {items.map((it, i) => (
        <ReviewPrompt key={it.prompt.id} n={i + 1} item={it} />
      ))}
    </ol>
  );
}

function ReviewPrompt({ n, item }: { n: number; item: ReviewItem }) {
  const [open, setOpen] = useState(n === 1);
  const { prompt } = item;
  const byTier = [5, 4, 3, 2, 1, 0].map((t) => ({
    t: t as Tier,
    answers: prompt.answers.filter((a) => a.tier === t).sort((a, b) => a.name.localeCompare(b.name)),
  }));
  const id = `rv-${prompt.id}`;
  return (
    <li className="card flat review-item" data-testid="review-item">
      <div className="spread">
        <div>
          <div className="kicker">
            {n}. {topicInfo(prompt.topic).short}
          </div>
          <h3 className="review-q">{prompt.text}</h3>
          <div className="row small">
            <span className="muted">You:</span>
            {item.yourAnswer ? <strong>{item.yourAnswer}</strong> : <span className="muted">no answer</span>}
            <TierBadge tier={item.yourTier} />
            {item.judged && <span className="tag">Judge-approved</span>}
          </div>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-flush"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open ? "Hide" : "Show"} all {prompt.answers.length}
        </button>
      </div>
      {open && (
        <div id={id} className="review-tiers">
          {byTier.map(({ t, answers }) =>
            answers.length ? (
              <section key={t} aria-label={TIERS[t]!.name}>
                <h4 className="review-tier-h">
                  <TierBadge tier={t} />
                </h4>
                <ul className="list review-answers">
                  {answers.map((a) => (
                    <ListRow
                      key={a.name}
                      tier={t}
                      name={a.name}
                      note={a.note}
                      mine={a.name === item.yourAnswer}
                      testId="review-answer"
                    />
                  ))}
                </ul>
              </section>
            ) : null,
          )}
        </div>
      )}
    </li>
  );
}
