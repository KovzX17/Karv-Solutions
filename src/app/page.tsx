import Link from "next/link";
import { Reveal, CountUp } from "@/components/Reveal";
import Icon from "@/components/Icons";
import Testimonials from "@/components/Testimonials";
import { PrimaryCta } from "@/components/Cta";
import { SERVICES } from "@/lib/services";
import { COMPANY, whatsapp } from "@/lib/company";

const HERO_CTA = {
  label: "Talk to us",
  href: whatsapp("Hi Karv Solutions — I'd like to know more about your services."),
  external: true,
};

const PILLARS = [
  {
    icon: "shield" as const,
    title: "One name, fully accountable",
    body: "Six businesses, one standard. When it says Karv, a real team stands behind it — no hand-offs, no hiding.",
  },
  {
    icon: "heart" as const,
    title: "People before transactions",
    body: "Patients, students, guests, clients — we treat every relationship like it's the only one we have.",
  },
  {
    icon: "sparkle" as const,
    title: "Modern where it matters",
    body: "AI-native marketing and tech, classical care and teaching. We use the right tools, not the trendy ones.",
  },
  {
    icon: "check" as const,
    title: "Done properly, or not at all",
    body: "We'd rather do fewer things brilliantly than everything adequately. It's why people keep coming back.",
  },
];

const HOME_TESTIMONIALS = [
  {
    quote:
      "We use Karv for our marketing and our software. Two very different needs, one team we completely trust. That's rare.",
    name: "Sneha Kulkarni",
    role: "Founder, D2C brand",
  },
  {
    quote:
      "From my father's home care to my daughter's tuition, Karv has quietly become the name our whole family relies on.",
    name: "Aditi Ranade",
    role: "Pune",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-5 pb-16 pt-16 text-center md:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white/[0.03] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 animate-pulseGlow rounded-full bg-gold" />
              A multi-disciplinary group · {COMPANY.city.split(",")[0]}
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-7xl">
              Six businesses.
              <br />
              One obsession:{" "}
              <span className="text-gold-gradient">doing it properly.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {COMPANY.descriptor} Each vertical is run by specialists who live
              and breathe it — all held to the same uncompromising standard.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded-2xl bg-gold px-7 py-4 font-display text-base font-semibold text-canvas shadow-gold transition-transform active:scale-[0.98]"
              >
                Explore our services
                <span className="transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
              <a
                href={HERO_CTA.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-hairlineStrong px-7 py-4 font-display text-base font-medium text-ink transition-colors hover:border-gold/50 hover:text-gold"
              >
                Talk to us
              </a>
            </div>
          </Reveal>

          {/* Vertical chips */}
          <Reveal delay={0.24}>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-2.5">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${s.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-white/[0.02] px-4 py-2 text-sm text-ink/80 transition-colors hover:border-white/20 hover:text-ink"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: s.accent }}
                  />
                  {s.nav}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <section className="border-y border-hairline bg-white/[0.015]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-12 sm:grid-cols-4">
          {[
            { n: 6, suffix: "", label: "Specialist verticals" },
            { n: 1, suffix: "", label: "Name you can trust" },
            { n: 100, suffix: "%", label: "People-first, always" },
            { n: 24, suffix: "/7", label: "We're reachable" },
          ].map((s) => (
            <Reveal key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold text-gold sm:text-5xl">
                <CountUp to={s.n} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted sm:text-sm">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────────────────────── */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              What we do
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              One group. Six ways we move your life forward.
            </h2>
            <p className="mt-4 text-lg text-muted">
              Each Karv business is run by people who do this and only this.
              Pick the one you need — the standard is the same everywhere.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── WHY KARV ─────────────────────────────────────────────────────── */}
      <section className="border-y border-hairline bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Why Karv
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Different industries. The same promise.
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 4) * 0.07}>
                <div className="card-sheen relative h-full rounded-3xl border border-hairline bg-white/[0.03] p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <Testimonials
        items={HOME_TESTIMONIALS}
        title="Trusted across every vertical"
        lead="The same families and founders come back to Karv for completely different needs. That trust is the whole point."
      />

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="px-5 pb-24 pt-6">
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-hairline p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(233,196,106,0.18),transparent_70%)]" />
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Whatever you need, there's a{" "}
              <span className="text-gold-gradient">Karv</span> for it.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-muted">
              Tell us what you're after and we'll point you to the right team —
              or just handle it ourselves.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <PrimaryCta cta={HERO_CTA} />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-hairlineStrong px-6 py-4 font-display text-base font-medium text-ink transition-colors hover:border-gold/50 hover:text-gold"
              >
                Contact us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function ServiceCard({ service: s }: { service: (typeof SERVICES)[number] }) {
  const accentVars = {
    ["--accent" as string]: s.accent,
    ["--accent-rgb" as string]: s.accentRgb,
  } as React.CSSProperties;

  return (
    <Link
      href={`/${s.slug}`}
      style={accentVars}
      className="card-sheen group relative flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[color:var(--accent)]/40 hover:accent-glow"
    >
      {/* accent wash on hover */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `rgba(${s.accentRgb},0.35)` }}
      />
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl accent-soft accent-text transition-colors group-hover:accent-bg group-hover:text-canvas">
          <Icon name={s.icon} className="h-6 w-6" />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-widest text-muted">
          {s.category}
        </span>
      </div>

      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">{s.brand}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{s.short}</p>

      <span className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold accent-text">
        Explore
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
