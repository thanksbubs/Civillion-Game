import type { ReactNode } from "react";

/** A labelled number: big tabular figures, small label above, optional unit. */
export function Readout({
  label,
  value,
  unit,
  size = "md",
  testId,
}: {
  label: ReactNode;
  value: ReactNode;
  unit?: ReactNode;
  size?: "sm" | "md" | "lg";
  testId?: string;
}) {
  return (
    <div className={`readout readout-${size}`} data-testid={testId}>
      <span className="readout-label">{label}</span>
      <span className="readout-value">
        {value}
        {unit && <small>{unit}</small>}
      </span>
    </div>
  );
}
