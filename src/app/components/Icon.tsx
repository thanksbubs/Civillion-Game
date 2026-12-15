/** Inline SVG icons (no icon font, no network). Decorative unless given a title. */
const PATHS: Record<string, string> = {
  hardhat: "M4 16h16v2H4zM5 15a7 7 0 0 1 14 0zM11 6h2v4h-2z",
  tower: "M8 21V5l4-3 4 3v16M10 8h1M13 8h1M10 11h1M13 11h1M10 14h1M13 14h1M6 21h12",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4",
  help: "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.5M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20z",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .3-1.3-1.3.3-2-3-1-1 2h-2l-1-2-3 1 .3 2L6 7.3 4 7 3 10l2 1v2l-2 1 1 3 2-.3 1.3 1.3-.3 2 3 1 1-2h2l1 2 3-1-.3-2 1.3-1.3 2 .3 1-3-2-1z",
  share: "M12 3v12M7 8l5-5 5 5M5 13v7h14v-7",
  sound: "M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11",
  mute: "M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6",
  clock: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 6v6l4 2",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M18 21v-1a6 6 0 0 0-3-5.2",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7",
  flame: "M12 22c4 0 7-2.7 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 4.5-5 8 0 4.3 3 7 7 7z",
  check: "M4 12l5 5L20 6",
  x: "M5 5l14 14M19 5L5 19",
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  grad: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a8 8 0 0 1 16 0v1",
  wifi: "M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01",
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 22, title, className }: { name: IconName; size?: number; title?: string; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

/** The Civillion mark: a hard hat over a tower. */
export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="9" fill="var(--ink)" />
      <rect x="13" y="16" width="14" height="19" fill="var(--accent)" />
      <g fill="var(--ink)">
        <rect x="15.5" y="19" width="3" height="3" />
        <rect x="21.5" y="19" width="3" height="3" />
        <rect x="15.5" y="25" width="3" height="3" />
        <rect x="21.5" y="25" width="3" height="3" />
      </g>
      <path d="M9 14a11 9 0 0 1 22 0z" fill="var(--orange)" />
      <rect x="7" y="13" width="26" height="3" rx="1.5" fill="var(--orange)" />
      <rect x="18.5" y="5" width="3" height="5" rx="1" fill="var(--accent)" />
    </svg>
  );
}
