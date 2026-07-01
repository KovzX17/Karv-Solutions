import Link from "next/link";
import { Reveal } from "./Reveal";
import Icon from "./Icons";
import Testimonials from "./Testimonials";
import { CtaRow, PrimaryCta } from "./Cta";
import type { Service } from "@/lib/services";

/** Full dedicated page for a single Karv vertical, driven entirely by data. */
export default function ServicePage({ service: s }: { service: Service }) {
  const accentVars = {
    ["--accent" as string]: s.accent,
    ["--accent-rgb" as string]: s.accentRgb,
  } as React.CSSProperties;

  return (
    <div style={accentVars}>
      {/* Breadcrumb + hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]">
          <div
            className="absolute left-1/2 top-[-140px] h-[420px] w-[820px] max-w-[95vw] -translate-x-1/2 rounded-full blur-[120px]"
            style={{ background: `radial-gradient(closest-side, rgba(${s.accentRgb},0.28), transparent)` }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 md:pt-16">
          <Reveal>
            <nav className="flex items-center gap-2 text-xs text-muted">
              <Link href="/" className="transition-colors hover:text-ink">
                Karv Solutions
              </Link>
              <span>/</span>
              <span className="accent-text">{s.category}</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Copy */}
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white shadow-card px-3.5 py-1.5 text-xs font-medium uppercase tracking-widest">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md accent-soft accent-text">
                    <Icon name={s.icon} className="h-3.5 w-3.5" />
                  </span>
                  <span className="accent-text">{s.brand}</span>
                  {s.badge && (
                    <>
                      <span className="text-muted">·</span>
                      <span className="text-muted">{s.badge}</span>
                    </>
                  )}
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[0.98] tracking-tight sm:text-6xl">
                  {s.hero}
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  {s.heroLead}
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-9">
                  <CtaRow primary={s.primaryCta} secondary={s.secondaryCta} />
                </div>
              </Reveal>
            </div>

            {/* Hero showcase card */}
            <Reveal delay={0.12}>
              <HeroVisual service={s} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      {s.stats && s.stats.length > 0 && (
        <section className="border-y border-hairline bg-white">
          <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-hairline px-5">
            {s.stats.map((st) => (
              <div key={st.label} className="px-3 py-8 text-center">
                <div className="font-display text-3xl font-bold accent-text sm:text-4xl">
                  {st.value}
                </div>
                <div className="mt-1.5 text-xs leading-snug text-muted sm:text-sm">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Offerings OR sub-services */}
      {s.subServices && s.subServices.length > 0 ? (
        <section className="mx-auto max-w-7xl px-5 py-20">
          <SectionHeader eyebrow="What we offer" title={s.sectionTitle} lead={s.sectionLead} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {s.subServices.map((sub, i) => (
              <Reveal key={sub.name} delay={i * 0.08}>
                <div className="card-sheen relative flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-card p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl accent-soft accent-text">
                    <Icon name={sub.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold">{sub.name}</h3>
                  {sub.location && (
                    <p className="mt-1 flex items-center gap-1.5 text-sm accent-text">
                      <Icon name="pin" className="h-3.5 w-3.5" />
                      {sub.location}
                    </p>
                  )}
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{sub.body}</p>
                  <ul className="mt-6 space-y-2.5">
                    {sub.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full accent-soft accent-text">
                          <Icon name="check" className="h-2.5 w-2.5" strokeWidth={2.4} />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-2">
                    <PrimaryCta cta={sub.cta} />
                    {sub.cta.note && (
                      <p className="mt-2.5 text-xs text-muted">{sub.cta.note}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-7xl px-5 py-20">
          <SectionHeader eyebrow="What we offer" title={s.sectionTitle} lead={s.sectionLead} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {s.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 2) * 0.08}>
                <div className="card-sheen group relative flex h-full gap-5 rounded-3xl border border-hairline bg-white shadow-card p-7 transition-transform hover:-translate-y-1">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl accent-soft accent-text transition-colors">
                    <Icon name={o.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{o.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{o.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Practitioner block (astro) */}
      {s.person && (
        <section className="mx-auto max-w-5xl px-5 py-12">
          <Reveal>
            <div className="card-sheen relative overflow-hidden rounded-3xl border border-hairline bg-white shadow-card p-8 sm:p-12">
              <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
                <div
                  className="flex h-24 w-24 flex-none items-center justify-center rounded-2xl font-display text-4xl font-bold accent-soft accent-text"
                >
                  {s.person.name.charAt(0)}
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] accent-text">
                    Your consultant
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold">{s.person.name}</h3>
                  <p className="mt-0.5 text-sm text-muted">{s.person.role}</p>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/85">
                    {s.person.bio}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Why us */}
      <section className="border-y border-hairline bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] accent-text">
                Why {s.brand}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                The standard we hold ourselves to.
              </h2>
              <p className="mt-4 max-w-md text-muted">
                Every service under the Karv name carries the same promise: real
                people, real accountability, and work we'd be happy to put our own
                name on.
              </p>
              <div className="mt-8">
                <PrimaryCta cta={s.primaryCta} />
              </div>
            </div>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {s.highlights.map((h, i) => (
              <Reveal key={h} delay={(i % 2) * 0.06}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-hairline bg-canvas p-5">
                  <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full accent-bg text-canvas">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                  <span className="text-sm font-medium leading-snug text-ink/90">{h}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials items={s.testimonials} title={`Trusted by our ${s.category.toLowerCase()} clients`} />

      {/* Final CTA */}
      <section className="px-5 pb-24 pt-6">
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-hairline bg-white p-10 text-center shadow-card sm:p-16">
            <div
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background: `radial-gradient(80% 120% at 50% 0%, rgba(${s.accentRgb},0.18), transparent 70%)`,
              }}
            />
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Ready when you are.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted">
              Reach out and we'll take it from here — no pressure, just a real
              conversation about what you need.
            </p>
            <div className="mt-9 flex justify-center">
              <CtaRow primary={s.primaryCta} secondary={s.secondaryCta} align="center" />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal>
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] accent-text">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
      </div>
    </Reveal>
  );
}

/** Adaptive floating hero card: person → astro, sub-services → hospitality,
    otherwise the offerings menu. */
function HeroVisual({ service: s }: { service: Service }) {
  const rows =
    s.subServices && s.subServices.length > 0
      ? s.subServices.map((x) => ({ icon: x.icon, title: x.name, sub: x.location }))
      : s.offerings.map((x) => ({ icon: x.icon, title: x.title, sub: undefined }));

  return (
    <div className="relative">
      <div
        className="absolute -inset-4 -z-10 rounded-[2.5rem] blur-2xl"
        style={{ background: `rgba(${s.accentRgb},0.10)` }}
      />
      <div className="animate-floaty card-sheen rounded-[1.75rem] border border-hairlineStrong bg-canvas2/70 p-6 shadow-card backdrop-blur-xl sm:p-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl accent-bg text-canvas">
              <Icon name={s.icon} className="h-5 w-5" strokeWidth={2} />
            </span>
            <div>
              <div className="font-display text-sm font-semibold leading-tight">{s.brand}</div>
              <div className="text-[11px] uppercase tracking-widest text-muted">{s.category}</div>
            </div>
          </div>
          <span className="flex h-2.5 w-2.5">
            <span className="h-2.5 w-2.5 animate-pulseGlow rounded-full accent-bg" />
          </span>
        </div>

        <div className="my-5 rule" />

        <div className="space-y-2.5">
          {rows.map((r) => (
            <div
              key={r.title}
              className="flex items-center gap-3 rounded-xl border border-hairline bg-canvas px-3.5 py-3"
            >
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg accent-soft accent-text">
                <Icon name={r.icon} className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-ink/90">{r.title}</span>
                {r.sub && <span className="block text-xs text-muted">{r.sub}</span>}
              </span>
              <span className="ml-auto accent-text">
                <Icon name="arrow" className="h-4 w-4" />
              </span>
            </div>
          ))}
        </div>

        {s.person && (
          <div className="mt-5 flex items-center gap-3 rounded-xl accent-soft p-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full accent-bg font-display text-sm font-bold text-canvas">
              {s.person.name.charAt(0)}
            </span>
            <span>
              <span className="block text-sm font-semibold">{s.person.name}</span>
              <span className="block text-xs text-muted">{s.person.role}</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
