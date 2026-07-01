/**
 * Simple legal-document wrapper. The global header/footer come from the root
 * layout, so this only styles the article itself.
 */
export default function LegalDoc({
  title,
  lastUpdated,
  intro,
  children,
}: {
  title: string;
  lastUpdated: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-2 text-sm text-muted">Last updated: {lastUpdated}</p>
      {intro && (
        <p className="mt-6 leading-relaxed text-muted">{intro}</p>
      )}
      <div className="legal mt-8 space-y-8">{children}</div>
    </article>
  );
}

export function LegalSection({
  heading,
  id,
  children,
}: {
  heading: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-xl font-semibold text-ink">{heading}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}
