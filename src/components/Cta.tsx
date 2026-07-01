import Link from "next/link";
import type { Cta } from "@/lib/services";

/** Renders an internal <Link> or external <a> depending on the cta shape. */
function Anchor({
  cta,
  className,
  children,
}: {
  cta: Cta;
  className?: string;
  children: React.ReactNode;
}) {
  if (cta.external) {
    return (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={cta.href} className={className}>
      {children}
    </Link>
  );
}

/** Solid accent button (uses the active --accent). */
export function PrimaryCta({ cta }: { cta: Cta }) {
  return (
    <Anchor
      cta={cta}
      className="group inline-flex items-center gap-2 rounded-2xl accent-bg px-6 py-4 font-display text-base font-semibold text-canvas shadow-accent transition-transform active:scale-[0.98]"
    >
      {cta.label}
      <span className="transition-transform group-hover:translate-x-0.5">→</span>
    </Anchor>
  );
}

/** Outlined secondary button. */
export function GhostCta({ cta }: { cta: Cta }) {
  return (
    <Anchor
      cta={cta}
      className="inline-flex items-center gap-2 rounded-2xl border border-hairlineStrong px-6 py-4 font-display text-base font-medium text-ink transition-colors hover:border-[color:var(--accent)]/50 hover:accent-text"
    >
      {cta.label}
    </Anchor>
  );
}

/** Primary + optional secondary, with the primary's note underneath. */
export function CtaRow({
  primary,
  secondary,
  align = "left",
}: {
  primary: Cta;
  secondary?: Cta;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "flex flex-col items-center" : ""}>
      <div
        className={`flex flex-wrap items-center gap-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <PrimaryCta cta={primary} />
        {secondary && <GhostCta cta={secondary} />}
      </div>
      {primary.note && (
        <p
          className={`mt-3 text-sm text-muted ${
            align === "center" ? "text-center" : ""
          }`}
        >
          {primary.note}
        </p>
      )}
    </div>
  );
}
