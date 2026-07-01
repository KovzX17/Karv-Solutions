import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import Icon from "@/components/Icons";
import { PrimaryCta } from "@/components/Cta";
import { SERVICES } from "@/lib/services";
import { COMPANY, whatsapp } from "@/lib/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Karv Solutions — specialist teams across healthcare, marketing, astrology, education, hospitality and technology, built on one idea: do it properly.",
};

const VALUES = [
  {
    icon: "shield" as const,
    title: "Trust is the product",
    body: "In every one of our businesses, people are handing us something precious — their health, their child, their brand, their money. We never forget that.",
  },
  {
    icon: "check" as const,
    title: "Depth over breadth",
    body: "We're a group, but each vertical is run by specialists who live in that world. You get a focused expert, backed by a group that guards its name.",
  },
  {
    icon: "sparkle" as const,
    title: "Old values, new tools",
    body: "Classical care, teaching and astrology done with integrity — powered, where it genuinely helps, by modern AI, engineering and design.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 pb-14 pt-16 text-center md:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted shadow-card">
              About Karv Solutions
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-7 font-display text-5xl font-bold leading-[1] tracking-tight sm:text-6xl">
              A group built on a{" "}
              <span className="text-brand-gradient">simple stubbornness.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
              Karv Solutions began with one belief: that most things are done
              carelessly, and that there's a real business in simply doing them
              properly. Today it shows up in everything we touch — from a
              doctor's video call to a launched piece of software — and it never
              bends.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-3xl px-5 py-12">
        <Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-ink/85">
            <p>
              We didn't set out to build a conglomerate. We set out to solve
              real problems for real people in {COMPANY.city.split(",")[0]} — a
              patient who needed a doctor without the wait, a business that
              deserved better marketing, a family looking for a child's day care
              they could actually trust.
            </p>
            <p>
              Each time, the answer was the same: gather genuine specialists,
              hold them to an uncompromising standard, and put our own name
              behind the result. That name is{" "}
              <span className="font-semibold text-brand">Karv</span>.
            </p>
            <p>
              From a registered clinical establishment to an AI-native software
              studio, from Vedic astrology to a hillside home-stay, our verticals
              couldn't look more different. What binds them is the promise you
              feel the moment you deal with any of us — that someone here
              genuinely cares whether it's done right.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="border-y border-hairline bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                What we stand for
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                The values under every Karv business.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card-sheen relative h-full rounded-3xl border border-hairline bg-canvas p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/12 text-brand">
                    <Icon name={v.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Verticals recap */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
            The teams behind Karv
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.06}>
              <Link
                href={`/${s.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-hairline bg-white p-5 shadow-card transition-colors hover:border-brand/40"
              >
                <span
                  className="flex h-11 w-11 flex-none items-center justify-center rounded-xl"
                  style={{ backgroundColor: `rgba(${s.accentRgb},0.12)`, color: s.accent }}
                >
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display text-base font-semibold">{s.brand}</span>
                  <span className="block text-sm text-muted">{s.category}</span>
                </span>
                <span
                  className="ml-auto transition-transform group-hover:translate-x-1"
                  style={{ color: s.accent }}
                >
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 pt-6">
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-hairline bg-white p-10 text-center shadow-card sm:p-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(124,58,237,0.12),transparent_70%)]" />
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Come see what “properly” feels like.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-muted">
              Reach out to any of our teams — we're genuinely glad to hear from you.
            </p>
            <div className="mt-9 flex justify-center">
              <PrimaryCta
                cta={{
                  label: "Get in touch",
                  href: whatsapp("Hi Karv Solutions — I'd like to get in touch."),
                  external: true,
                }}
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
