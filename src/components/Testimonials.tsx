import { Reveal } from "./Reveal";
import type { Testimonial } from "@/lib/services";

function Stars() {
  return (
    <div className="flex gap-0.5 accent-text" aria-label="5 out of 5">
      {Array.from({ length: 5 }).map((_, j) => (
        <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="m12 3 2.5 5.5 6 .6-4.5 4 1.3 5.9L12 21l-5.3 3 1.3-5.9-4.5-4 6-.6L12 3Z" />
        </svg>
      ))}
    </div>
  );
}

/** Testimonial grid. Recolours to the active --accent (see globals.css). */
export default function Testimonials({
  items,
  title = "What people say",
  lead,
}: {
  items: Testimonial[];
  title?: string;
  lead?: string;
}) {
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] accent-text">
          Testimonials
        </p>
        <h2 className="mt-3 text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {lead && (
          <p className="mx-auto mt-3 max-w-lg text-center text-muted">{lead}</p>
        )}
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {items.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 0.08}>
            <figure className="card-sheen relative h-full rounded-3xl border border-hairline bg-white shadow-card p-7 backdrop-blur-sm">
              <div className="mb-4">
                <Stars />
              </div>
              <blockquote className="font-serif text-lg leading-relaxed text-ink/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-full font-display text-sm font-semibold accent-soft accent-text"
                >
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    {t.name}
                  </span>
                  <span className="block text-xs text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
