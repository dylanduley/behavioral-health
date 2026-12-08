import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small uppercase label, for dates and kickers above a title. */
export const eyebrow = "text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground";

/** Section heading inside a page (Apple Health style: plain, bold, sentence case). */
export const sectionLabel = "text-lg font-semibold tracking-tight text-foreground";

/** Page title. One size everywhere. */
export const pageTitle = "font-display text-[2rem] leading-[1.15] tracking-tight md:text-[2.5rem]";

export function PageHeader({
  eyebrow: kicker,
  title,
  description,
  actions,
  back,
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  back?: { href: string; label: string };
  className?: string;
}) {
  return (
    <header className={cn("space-y-3", className)}>
      {back && <BackLink {...back} />}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0 max-w-2xl">
          {kicker && <p className={cn(eyebrow, "mb-1.5")}>{kicker}</p>}
          <h1 className={pageTitle}>{title}</h1>
          {description && <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}

/** A titled block of content. Every section on every page uses this spacing. */
export function Section({
  id,
  title,
  description,
  action,
  children,
  className,
}: {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={cn("scroll-mt-24", className)}>
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 id={id} className={sectionLabel}>{title}</h2>
          {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
        </div>
        {action && <div className="shrink-0 text-sm font-medium text-primary">{action}</div>}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function BackLink({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} className={cn("-ml-1 inline-flex items-center gap-0.5 text-sm font-medium text-primary hover:underline", className)}>
      <ChevronLeft aria-hidden size={18} /> {label}
    </Link>
  );
}
