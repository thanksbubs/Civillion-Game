import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";

/**
 * Label + control + hint/error. The error replaces the hint, is tied to the control with
 * aria-describedby and marks it aria-invalid.
 */
export function Field({
  label,
  hint,
  error,
  hideLabel = false,
  children,
}: {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  hideLabel?: boolean;
  children: (ids: { id: string; describedBy: string | undefined; invalid: boolean }) => ReactNode;
}) {
  const id = useId();
  const msgId = `${id}-msg`;
  const msg = error || hint;
  return (
    <div className="field">
      <label htmlFor={id} className={hideLabel ? "sr-only" : "field-label"}>
        {label}
      </label>
      {children({ id, describedBy: msg ? msgId : undefined, invalid: Boolean(error) })}
      {msg && (
        <p id={msgId} className={error ? "field-msg field-msg-bad" : "field-msg"}>
          {msg}
        </p>
      )}
    </div>
  );
}

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; size?: never }
>(function Input({ invalid, className = "", ...rest }, ref) {
  return <input ref={ref} className={`input ${className}`.trim()} aria-invalid={invalid || undefined} {...rest} />;
});
