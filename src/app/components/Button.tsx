import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface Common {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  /** Leading icon (decorative). */
  icon?: ReactNode;
}

export function buttonClass({ variant = "secondary", size = "md", block = false }: Common, extra = "") {
  return ["btn", `btn-${variant}`, size !== "md" ? `btn-${size}` : "", block ? "btn-block" : "", extra]
    .filter(Boolean)
    .join(" ");
}

/**
 * The one button. primary = the single main action on a screen (amber); secondary = outlined;
 * ghost = low-emphasis text action. `loading` keeps the label for screen readers, shows a spinner and blocks clicks.
 */
export function Button({
  variant,
  size,
  block,
  icon,
  loading = false,
  className = "",
  children,
  type = "button",
  disabled,
  ...rest
}: Common & { loading?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, block }, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="spinner" aria-hidden="true" /> : icon}
      {children}
    </button>
  );
}

/** A router link that looks like a button. */
export function ButtonLink({
  variant,
  size,
  block,
  icon,
  className = "",
  children,
  ...rest
}: Common & LinkProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link className={buttonClass({ variant, size, block }, className)} {...rest}>
      {icon}
      {children}
    </Link>
  );
}
