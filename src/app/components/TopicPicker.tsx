import { TOPICS } from "../../engine/topics.ts";
import { Toggle } from "./Toggle.tsx";
import type { TopicId } from "../../engine/types.ts";

/** Topic selection: null = all topics, [] = none selected. */
export type TopicSelection = TopicId[] | null;

/** Multi-select topic chips with All / Clear. */
export function TopicPicker({
  value,
  onChange,
  available,
  label = "Topics",
}: {
  value: TopicSelection;
  onChange: (v: TopicSelection) => void;
  available: readonly TopicId[];
  label?: string;
}) {
  const avail = TOPICS.filter((t) => available.includes(t.id));
  const chosen = resolveTopics(value, available);
  const toggle = (id: TopicId) => {
    const next = chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id];
    onChange(next.length === avail.length ? null : next);
  };
  const status =
    value === null
      ? "All topics"
      : chosen.length === 0
        ? "No topics selected"
        : `${chosen.length} of ${avail.length} selected`;
  return (
    <fieldset className="picker">
      <legend className="sr-only">{label}</legend>
      <div className="spread">
        <span className="kicker" aria-hidden="true">
          {label}
        </span>
        <div className="row">
          <span className="small muted" aria-live="polite">
            {status}
          </span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange(null)}>
            All
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange([])}>
            Clear
          </button>
        </div>
      </div>
      <div className="chips" role="group" aria-label={label}>
        {avail.map((t) => (
          <Toggle key={t.id} on={chosen.includes(t.id)} onClick={() => toggle(t.id)} title={t.blurb}>
            {t.short}
          </Toggle>
        ))}
      </div>
    </fieldset>
  );
}

export const resolveTopics = (value: TopicSelection, available: readonly TopicId[]): TopicId[] =>
  value === null ? [...available] : value.filter((t) => available.includes(t));
