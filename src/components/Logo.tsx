import Link from "next/link";

/**
 * Karv Solutions mark — a geometric "K" monogram in a violet-filled badge,
 * with the wordmark. `href` wraps it in a link (default: home). Pass
 * `wordmark={false}` for the bare mark.
 */
export default function Logo({
  className = "",
  href = "/",
  wordmark = true,
}: {
  className?: string;
  href?: string | null;
  wordmark?: boolean;
}) {
  const inner = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <linearGradient id="karvViolet" x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A78BFA" />
            <stop offset="0.55" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="38" height="38" rx="10" fill="url(#karvViolet)" />
        {/* K monogram */}
        <path
          d="M14 10v20"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M26.5 10 15 20l11.5 10"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="12.5" r="1.8" fill="#FFFFFF" />
      </svg>
      {wordmark && (
        <span className="font-display text-lg font-semibold tracking-tight leading-none text-ink">
          Karv <span className="text-brand-gradient">Solutions</span>
        </span>
      )}
    </span>
  );

  if (href === null) return inner;
  return (
    <Link href={href} aria-label="Karv Solutions — home" className="inline-flex">
      {inner}
    </Link>
  );
}
