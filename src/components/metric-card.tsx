import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function MetricCard({
  title,
  icon: Icon,
  color = "var(--primary)",
  href,
  value,
  unit,
  caption,
  aside,
  className,
}: {
  title: string;
  icon: LucideIcon;
  color?: string;
  href?: string;
  value: React.ReactNode;
  unit?: string;
  caption?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  const body = (
    <Card interactive={Boolean(href)} className={cn("flex h-full flex-col gap-3 p-4", !href && className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold" style={{ color }}>
          <Icon aria-hidden size={16} className="shrink-0" /> {title}
        </p>
        {href && <ChevronRight aria-hidden size={16} className="shrink-0 text-muted-foreground" />}
      </div>
      <div>
        <p className="text-3xl font-semibold leading-none">
          {value}
          {unit && <span className="ml-1 text-base font-normal text-muted-foreground">{unit}</span>}
        </p>
        {caption && <p className="mt-2 text-xs text-muted-foreground">{caption}</p>}
      </div>
      {aside && <div className="mt-auto w-full">{aside}</div>}
    </Card>
  );
  return href ? <Link href={href} className={cn("block", className)}>{body}</Link> : body;
}
