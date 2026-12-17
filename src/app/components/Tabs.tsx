import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";

/**
 * WAI-ARIA tabs: one tab stop, arrow keys / Home / End move between tabs, selection follows focus.
 * Render the panel for the selected tab as `children`.
 */
export function Tabs<T extends string>({
  label,
  tabs,
  value,
  onChange,
  children,
}: {
  label: string;
  tabs: readonly (readonly [T, string])[];
  value: T;
  onChange: (v: T) => void;
  children: ReactNode;
}) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = tabs.findIndex(([v]) => v === value);
  const move = (e: KeyboardEvent) => {
    const n = tabs.length;
    const to =
      e.key === "ArrowRight"
        ? (idx + 1) % n
        : e.key === "ArrowLeft"
          ? (idx - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (to < 0) return;
    e.preventDefault();
    onChange(tabs[to]![0]);
    refs.current[to]?.focus();
  };
  return (
    <div className="tabs">
      <div className="tablist" role="tablist" aria-label={label} onKeyDown={move}>
        {tabs.map(([v, text], i) => (
          <button
            key={v}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-${v}`}
            aria-selected={v === value}
            aria-controls={`${id}-panel`}
            tabIndex={v === value ? 0 : -1}
            className="tab"
            onClick={() => onChange(v)}
          >
            {text}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${value}`} className="tabpanel">
        {children}
      </div>
    </div>
  );
}
