import { AlertTriangle, CheckCircle2, Minus, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Outcome, OutcomeStatus } from "@/lib/outcomes";

const icons: Record<OutcomeStatus, React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>> = {
  worsening: AlertTriangle,
  remission: CheckCircle2,
  minimal: CheckCircle2,
  response: CheckCircle2,
  improving: TrendingDown,
  "no-change": Minus,
  insufficient: Minus,
};

const tone: Record<OutcomeStatus, string> = {
  worsening: "text-danger",
  remission: "text-primary",
  minimal: "text-primary",
  response: "text-primary",
  improving: "text-primary",
  "no-change": "text-muted-foreground",
  insufficient: "text-muted-foreground",
};

export function OutcomeBadge({ outcome, measure, className }: { outcome: Outcome; measure?: string; className?: string }) {
  const Icon = icons[outcome.status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap text-sm", tone[outcome.status], className)}>
      <Icon aria-hidden size={14} />
      {measure && <span className="font-medium">{measure}</span>}
      <span>{outcome.label}</span>
      <span className="sr-only">. {outcome.detail}</span>
    </span>
  );
}
