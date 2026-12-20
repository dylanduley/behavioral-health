/** Heading for the case study and design system pages. */
export const docSectionTitle = "font-display text-3xl tracking-tight";

export function PageIntro({
  eyebrow,
  title,
  children,
  facts,
  actions,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
  facts?: readonly (readonly [string, string])[];
  actions?: React.ReactNode;
}) {
  return (
    <header>
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl">{title}</h1>
      <div className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{children}</div>
      {facts && (
        <dl className="mt-8 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-surface px-5 py-4">
              <dt className="text-sm text-muted-foreground">{k}</dt>
              <dd className="mt-1 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
    </header>
  );
}
