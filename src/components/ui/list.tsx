import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type Tone = "green" | "teal" | "amber" | "rose" | "violet" | "sky" | "neutral";

const tones: Record<Tone, string> = {
  green: "bg-[oklch(0.93_0.05_150)] text-[oklch(0.42_0.09_150)] dark:bg-[oklch(0.32_0.05_150)] dark:text-[oklch(0.85_0.08_150)]",
  teal: "bg-[oklch(0.93_0.035_195)] text-[oklch(0.42_0.07_195)] dark:bg-[oklch(0.32_0.045_195)] dark:text-[oklch(0.85_0.07_195)]",
  amber: "bg-[oklch(0.94_0.05_75)] text-[oklch(0.48_0.1_60)] dark:bg-[oklch(0.34_0.05_70)] dark:text-[oklch(0.86_0.09_75)]",
  rose: "bg-[oklch(0.94_0.035_20)] text-[oklch(0.48_0.11_20)] dark:bg-[oklch(0.33_0.05_20)] dark:text-[oklch(0.85_0.08_20)]",
  violet: "bg-[oklch(0.94_0.03_295)] text-[oklch(0.45_0.09_295)] dark:bg-[oklch(0.33_0.05_295)] dark:text-[oklch(0.85_0.07_295)]",
  sky: "bg-[oklch(0.94_0.03_240)] text-[oklch(0.45_0.09_240)] dark:bg-[oklch(0.33_0.05_240)] dark:text-[oklch(0.85_0.07_240)]",
  neutral: "bg-muted text-muted-foreground",
};

/** Rounded square with an icon, used as the leading element of rows and cards. */
export function IconTile({ icon: Icon, tone = "green", size = "md", className }: { icon: LucideIcon; tone?: Tone; size?: "sm" | "md" | "lg"; className?: string }) {
  const s = { sm: "size-8 rounded-[0.6rem]", md: "size-10 rounded-xl", lg: "size-14 rounded-2xl" }[size];
  const px = { sm: 16, md: 20, lg: 26 }[size];
  return (
    <span aria-hidden className={cn("inline-flex shrink-0 items-center justify-center", s, tones[tone], className)}>
      <Icon size={px} />
    </span>
  );
}

/** Inset grouped list: one card, rows separated by hairlines. */
export function List({ className, children, label }: { className?: string; children: React.ReactNode; label?: string }) {
  return (
    <ul aria-label={label} className={cn("divide-y divide-border overflow-hidden rounded-card border border-border bg-surface", className)}>
      {children}
    </ul>
  );
}

export function ListRow({
  icon,
  tone,
  title,
  description,
  meta,
  trailing,
  href,
  onClick,
  className,
}: {
  icon?: LucideIcon;
  tone?: Tone;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Small text on the right, before the chevron. */
  meta?: React.ReactNode;
  /** Replaces the chevron, e.g. a switch or a button. */
  trailing?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const inner = (
    <>
      {icon && <IconTile icon={icon} tone={tone} size="sm" />}
      <span className="min-w-0 flex-1">
        <span className="block font-medium leading-snug">{title}</span>
        {description && <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{description}</span>}
      </span>
      {meta && <span className="shrink-0 text-sm text-muted-foreground">{meta}</span>}
      {trailing ?? ((href || onClick) && <ChevronRight aria-hidden size={18} className="shrink-0 text-muted-foreground/70" />)}
    </>
  );
  const row = "flex min-h-14 w-full items-center gap-3.5 px-4 py-3 text-left";
  return (
    <li className={className}>
      {href ? (
        <Link href={href} className={cn(row, "transition-colors hover:bg-muted/60")}>{inner}</Link>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={cn(row, "transition-colors hover:bg-muted/60")}>{inner}</button>
      ) : (
        <div className={row}>{inner}</div>
      )}
    </li>
  );
}
