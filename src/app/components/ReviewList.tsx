import { useDeferredValue, useId, useMemo, useState } from "react";
import { compilePrompt, match } from "../../engine/match.ts";
import { useMediaQuery } from "../hooks/useMediaQuery.ts";
import { TIERS } from "../../engine/scoring.ts";
import { topicInfo } from "../../engine/topics.ts";
import type { Tier } from "../../engine/types.ts";
import type { RevealPrompt } from "../lib/round.ts";
import { ListRow } from "./ListRow.tsx";
import { RankMark, TierBadge } from "./TierBadge.tsx";

export interface ReviewItem {
  prompt: RevealPrompt;
  yourAnswer: string | null;
  yourTier: Tier | null;
  judged?: boolean;
}

type Filter = "all" | Tier;

const fold = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/**
 * The round's prompts as a list to pick from, and one answer browser for the picked prompt:
 * filter by tier, type to search (the real matcher also runs, so a typo still finds its answer),
 * and scroll the list, rarest first.
 */
export function ReviewList({ items }: { items: ReviewItem[] }) {
  const [sel, setSel] = useState(0);
  // Side by side on wide screens; on phones the answers open right under the picked prompt.
  const wide = useMediaQuery("(min-width: 56.25em)");
  const item = items[Math.min(sel, items.length - 1)]!;
  return (
    <div className="review">
      <ol className="review-prompts" aria-label="Prompts this round">
        {items.map((it, i) => (
          <li key={it.prompt.id} data-testid="review-item">
            <button
              type="button"
              className="review-pick"
              aria-current={i === sel ? "true" : undefined}
              onClick={() => setSel(i)}
            >
              <span className="review-pick-topic">{topicInfo(it.prompt.topic).short}</span>
              <span className="review-pick-q">{it.prompt.text}</span>
              <span className="review-pick-you">
                <RankMark tier={it.yourTier} />
                {it.yourAnswer ?? "No answer"}
              </span>
            </button>
            {!wide && i === sel && <AnswerBrowser key={it.prompt.id} item={it} />}
          </li>
        ))}
      </ol>
      {wide && <AnswerBrowser key={item.prompt.id} item={item} />}
    </div>
  );
}

function AnswerBrowser({ item }: { item: ReviewItem }) {
  const { prompt } = item;
  const ids = useId();
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const query = useDeferredValue(q.trim());
  const cp = useMemo(
    () =>
      compilePrompt({ id: prompt.id, text: prompt.text, answers: prompt.answers.map((a) => ({ ...a, aliases: [] })) }),
    [prompt],
  );
  const sorted = useMemo(
    () => prompt.answers.slice().sort((a, b) => b.tier - a.tier || a.name.localeCompare(b.name)),
    [prompt],
  );
  const counts = useMemo(() => {
    const c = [0, 0, 0, 0, 0, 0];
    for (const a of prompt.answers) c[a.tier]!++;
    return c;
  }, [prompt]);

  const { shown, closest } = useMemo(() => {
    const inTier = filter === "all" ? sorted : sorted.filter((a) => a.tier === filter);
    if (!query) return { shown: inTier, closest: null as string | null };
    const f = fold(query);
    const hits = inTier.filter((a) => fold(a.name).includes(f) || (a.note && fold(a.note).includes(f)));
    const m = match(cp, query);
    const closest = m.kind === "match" ? m.answer.name : null;
    if (closest && !hits.some((a) => a.name === closest)) {
      const a = inTier.find((x) => x.name === closest);
      if (a) hits.unshift(a);
    }
    return { shown: hits, closest };
  }, [sorted, filter, query, cp]);

  const filters: [Filter, string, number][] = [
    ["all", "All", prompt.answers.length],
    ...([5, 4, 3, 2, 1, 0] as Tier[]).map((t): [Filter, string, number] => [t, TIERS[t]!.name, counts[t]!]),
  ];

  return (
    <section className="review-panel" aria-labelledby={`${ids}-h`}>
      <h3 id={`${ids}-h`} className="review-q">
        {prompt.text}
      </h3>
      <p className="review-you">
        {item.yourAnswer ? (
          <>
            <span className="muted">You said</span> <strong>{item.yourAnswer}</strong>
          </>
        ) : (
          <span className="muted">No answer</span>
        )}{" "}
        <TierBadge tier={item.yourTier} />
        {item.judged && <span className="tag">Judge-approved</span>}
      </p>
      <div className="review-filters" role="group" aria-label="Show tier">
        {filters.map(([v, label, n]) => (
          <button
            key={String(v)}
            type="button"
            className={`review-filter ${v === "all" ? "" : `review-filter-t${v}`}`.trim()}
            aria-pressed={filter === v}
            disabled={n === 0}
            onClick={() => setFilter(v)}
          >
            {label} <span className="review-filter-n">{n}</span>
          </button>
        ))}
      </div>
      <label className="sr-only" htmlFor={`${ids}-q`}>
        Search the answers to this prompt
      </label>
      <input
        id={`${ids}-q`}
        className="input review-search"
        type="search"
        placeholder={`Search ${prompt.answers.length} answers or try one`}
        autoComplete="off"
        spellCheck={false}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {query && (
        <p className="small review-try" aria-live="polite">
          {closest ? (
            <>
              “{query}” would score as <strong>{closest}</strong>.
            </>
          ) : shown.length ? (
            <>
              No exact score for “{query}”, but {shown.length}{" "}
              {shown.length === 1 ? "answer contains" : "answers contain"} it.
            </>
          ) : (
            <>“{query}” isn’t on the list for this prompt.</>
          )}
        </p>
      )}
      <ul
        className="list review-answers review-scroll"
        tabIndex={0}
        aria-label={`Answers, rarest first (${shown.length} shown)`}
      >
        {shown.map((a) => (
          <ListRow
            key={a.name}
            tier={a.tier}
            name={a.name}
            note={a.note}
            meta={`+${TIERS[a.tier]!.points}`}
            mine={a.name === item.yourAnswer}
            testId="review-answer"
          />
        ))}
      </ul>
      <p className="small muted review-count">
        {shown.length} of {prompt.answers.length} answers
      </p>
    </section>
  );
}
