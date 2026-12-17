import type { HTMLAttributes, ReactNode } from "react";

type Tag = "section" | "div" | "article" | "aside" | "li";

/**
 * A surface. raised = panel with an edge and shadow (one per region; never nest raised in raised);
 * flat = same surface without the shadow; well = a recessed area inside a panel.
 */
export function Panel({
  as: As = "section",
  tone = "raised",
  className = "",
  children,
  ...rest
}: { as?: Tag; tone?: "raised" | "flat" | "well"; children?: ReactNode } & HTMLAttributes<HTMLElement>) {
  const cls = tone === "well" ? "well" : tone === "flat" ? "card flat" : "card";
  return (
    <As className={`${cls} ${className}`.trim()} {...rest}>
      {children}
    </As>
  );
}
