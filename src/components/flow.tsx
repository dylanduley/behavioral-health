import Link from "next/link";
import { X, type LucideIcon } from "lucide-react";
import { pageTitle } from "@/components/page-header";
import { IconTile, type Tone } from "@/components/ui/list";
import { cn } from "@/lib/utils";

/**
 * Layout for every step-by-step flow (onboarding, thought record, questionnaires):
 * close + progress on top, one idea per screen, actions directly under the content.
 */
export function FlowFrame({
  close,
  step,
  total,
  children,
  footer,
  className,
  fill,
}: {
  /** Fill the parent's height: progress and actions stay put, only the content scrolls. */
  fill?: boolean;
  close?: { href: string; label: string };
  step: number;
  total: number;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto flex w-full max-w-xl flex-col", fill && "min-h-0", className)}>
      <div className="flex shrink-0 items-center gap-4">
        {close && (
          <Link href={close.href} aria-label={close.label} className="-ml-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground">
            <X aria-hidden size={20} />
          </Link>
        )}
        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={step + 1}
          aria-label={`Step ${step + 1} of ${total}`}
          className="flex flex-1 gap-1.5"
        >
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= step ? "bg-primary" : "bg-border")} />
          ))}
        </div>
        <span className="shrink-0 text-sm tabular-nums text-muted-foreground" aria-hidden>{step + 1} of {total}</span>
      </div>
      {fill ? (
        <div key={step} tabIndex={0} role="region" aria-label="Step content" className="rise scroll-area -mr-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset min-h-0 flex-1 overflow-y-auto overscroll-contain pb-8 pr-3 pt-8">{children}</div>
      ) : (
        <div key={step} className="rise flex-1 pt-10">{children}</div>
      )}
      {footer && <div className={fill ? "shrink-0 border-t border-border pb-6 pt-5" : "mt-10"}>{footer}</div>}
    </div>
  );
}

export function FlowIntro({
  icon,
  tone = "green",
  title,
  description,
  headingLevel = 1,
}: {
  icon?: LucideIcon;
  tone?: Tone;
  title: React.ReactNode;
  description?: React.ReactNode;
  headingLevel?: 1 | 2;
}) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <div>
      {icon && <IconTile icon={icon} tone={tone} size="lg" />}
      <H className={cn(pageTitle, icon && "mt-6")}>{title}</H>
      {description && <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}

/** Back + primary action, equal height, primary fills the rest. */
export function FlowActions({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-3 [&>*:last-child]:flex-1">{children}</div>;
}
