// Lightweight stroke icon set. One component, keyed by name, so data files can
// reference an icon with a plain string. All icons inherit `currentColor`.

export type IconName =
  | "video"
  | "clipboard"
  | "mind"
  | "homeHeart"
  | "film"
  | "globe"
  | "share"
  | "target"
  | "scroll"
  | "heart"
  | "briefcase"
  | "gem"
  | "compass"
  | "book"
  | "calculator"
  | "laptop"
  | "baby"
  | "bed"
  | "palm"
  | "code"
  | "bot"
  | "chip"
  | "layers"
  | "sparkle"
  | "shield"
  | "phone"
  | "mail"
  | "pin"
  | "check"
  | "arrow"
  | "star";

const P: Record<IconName, React.ReactNode> = {
  video: (
    <>
      <rect x="2" y="6" width="13" height="12" rx="2.5" />
      <path d="m15 10 6-3v10l-6-3" />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <path d="M9 4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4M9 11h6M9 15h4" />
    </>
  ),
  mind: (
    <>
      <path d="M12 3a5 5 0 0 0-5 5c-2 .8-2 4 .4 4.6.2 3 2.3 4.4 4.6 4.4V3Z" />
      <path d="M12 3a5 5 0 0 1 5 5c2 .8 2 4-.4 4.6-.2 3-2.3 4.4-4.6 4.4" />
      <path d="M12 17v4" />
    </>
  ),
  homeHeart: (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 10v9h12v-9" />
      <path d="M12 17c-1.6-1.2-2.6-2.1-2.6-3.2A1.4 1.4 0 0 1 12 12.6a1.4 1.4 0 0 1 2.6 1.2c0 1.1-1 2-2.6 3.2Z" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M3 15h18M8 4v16M16 4v16" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
    </>
  ),
  share: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </>
  ),
  scroll: (
    <>
      <path d="M6 4h11a2 2 0 0 1 2 2v11a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6" />
      <path d="M4 6a2 2 0 0 1 4 0v11M9 9h6M9 13h6" />
    </>
  ),
  heart: (
    <path d="M12 20c-4.6-3.2-7.5-6-7.5-9.2A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.5 2.8C19.5 14 16.6 16.8 12 20Z" />
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18" />
    </>
  ),
  gem: (
    <>
      <path d="M6 3h12l3 5-9 13L3 8Z" />
      <path d="M3 8h18M9 3 7 8l5 13 5-13-2-5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z" />
    </>
  ),
  calculator: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2.5" />
      <path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 18h4" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M2 20h20M9 16h6" />
    </>
  ),
  baby: (
    <>
      <circle cx="12" cy="6" r="2.5" />
      <path d="M8 12c1 1.2 2.4 2 4 2s3-.8 4-2M9.5 11.2 8 10M14.5 11.2 16 10" />
      <path d="M12 14v3M8 20l4-3 4 3" />
    </>
  ),
  bed: (
    <>
      <path d="M3 8v11M3 12h18v7M21 12v7" />
      <path d="M7 12v-2.5A1.5 1.5 0 0 1 8.5 8h9A1.5 1.5 0 0 1 19 9.5V12" />
      <circle cx="6.5" cy="10.5" r="1.5" />
    </>
  ),
  palm: (
    <>
      <path d="M12 21V9" />
      <path d="M12 9c-2-3-6-3-8-1 2-1 4 0 5 1M12 9c2-3 6-3 8-1-2-1-4 0-5 1M12 9c-1-3 0-6 2-7-2 .5-3 2-3 4M12 21h-3M12 21h3" />
    </>
  ),
  code: <path d="m9 8-5 4 5 4M15 8l5 4-5 4M13 5l-2 14" />,
  bot: (
    <>
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 4v4M9 13h.01M15 13h.01M9 16h6M2 12v3M22 12v3" />
    </>
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17l9 5 9-5" />,
  sparkle: (
    <path d="M12 3c.6 3.8 1.4 4.6 5 5-3.6.4-4.4 1.2-5 5-.6-3.8-1.4-4.6-5-5 3.6-.4 4.4-1.2 5-5ZM19 13c.3 1.6.7 2 2 2.2-1.3.2-1.7.6-2 2.2-.3-1.6-.7-2-2-2.2 1.3-.2 1.7-.6 2-2.2Z" />
  ),
  shield: (
    <path d="M12 3 5 6v5c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-3ZM9.5 12l1.8 1.8 3.5-3.6" />
  ),
  phone: (
    <path d="M6.5 3h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c4-4.5 6-7.8 6-10.5a6 6 0 1 0-12 0C6 13.2 8 16.5 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </>
  ),
  check: <path d="m4 12 5 5 11-11" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  star: (
    <path d="m12 3 2.5 5.5 6 .6-4.5 4 1.3 5.9L12 21l-5.3 3 1.3-5.9-4.5-4 6-.6L12 3Z" />
  ),
};

export default function Icon({
  name,
  className = "",
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {P[name]}
    </svg>
  );
}
