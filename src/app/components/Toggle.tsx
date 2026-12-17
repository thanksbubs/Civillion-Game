import type { ButtonHTMLAttributes } from "react";

/** An on/off choice shown as a square check, not a pill. Use inside a labelled group. */
export function Toggle({
  on,
  children,
  className = "",
  ...rest
}: { on: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`chip ${className}`.trim()} aria-pressed={on} {...rest}>
      <span className="chip-box" aria-hidden="true" />
      {children}
    </button>
  );
}
