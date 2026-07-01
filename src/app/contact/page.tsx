import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import Icon from "@/components/Icons";
import ContactForm from "@/components/ContactForm";
import { SERVICES } from "@/lib/services";
import { COMPANY, whatsapp, CONTACT_MAILTO } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Karv Solutions — healthcare, marketing, astrology, education, hospitality and technology. WhatsApp, call or email us.",
};

const METHODS = [
  {
    icon: "phone" as const,
    label: "WhatsApp / Call",
    value: COMPANY.phoneDisplay,
    href: whatsapp("Hi Karv Solutions — I'd like to get in touch."),
    external: true,
  },
  {
    icon: "mail" as const,
    label: "Email",
    value: COMPANY.email,
    href: CONTACT_MAILTO,
    external: false,
  },
  {
    icon: "pin" as const,
    label: "Based in",
    value: COMPANY.city,
    href: null,
    external: false,
  },
];

export default function ContactPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 pb-10 pt-16 text-center md:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white shadow-card px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Contact
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-7 font-display text-5xl font-bold leading-[1] tracking-tight sm:text-6xl">
              Let's <span className="text-brand-gradient">talk.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
              One message reaches all six businesses. Tell us what you need and
              the right team will get back to you — usually the same day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Left: methods + service links */}
          <Reveal>
            <div className="space-y-4">
              {METHODS.map((m) => {
                const inner = (
                  <div className="flex items-center gap-4 rounded-2xl border border-hairline bg-white shadow-card p-5">
                    <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-brand/15 text-brand">
                      <Icon name={m.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted">
                        {m.label}
                      </div>
                      <div className="mt-0.5 font-display text-lg font-semibold">
                        {m.value}
                      </div>
                    </div>
                  </div>
                );
                if (!m.href) return <div key={m.label}>{inner}</div>;
                return m.external ? (
                  <a
                    key={m.label}
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-transform hover:-translate-y-0.5"
                  >
                    {inner}
                  </a>
                ) : (
                  <a
                    key={m.label}
                    href={m.href}
                    className="block transition-transform hover:-translate-y-0.5"
                  >
                    {inner}
                  </a>
                );
              })}

              <div className="rounded-2xl border border-hairline bg-white p-5">
                <div className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Jump straight to a service
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/${s.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-xs text-ink/80 transition-colors hover:text-ink"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: s.accent }}
                      />
                      {s.nav}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <div className="card-sheen relative rounded-3xl border border-hairline bg-white shadow-card p-7 sm:p-8">
              <h2 className="font-display text-2xl font-bold">Send us a message</h2>
              <p className="mt-1.5 text-sm text-muted">
                No forms lost in an inbox — this goes straight to our WhatsApp.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
