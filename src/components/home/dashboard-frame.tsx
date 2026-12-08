import { Sparkline } from "@/components/charts/sparkline";
import { OutcomeBadge } from "@/components/outcome-badge";
import { moodColor } from "@/lib/mood-color";
import { outcomeFor } from "@/lib/outcomes";
import { clients } from "@/lib/seed";

export function DashboardFrame() {
  return (
    <div aria-hidden className="overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
      <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-danger/70" /><span className="size-2.5 rounded-full bg-warm" /><span className="size-2.5 rounded-full bg-primary/60" />
        <span className="ml-3 rounded-full bg-background px-3 py-0.5 text-xs text-muted-foreground">steady / caseload</span>
      </div>
      <div className="p-4 md:p-5">
        <p className="font-display text-xl">Caseload</p>
        <div className="mt-3 divide-y divide-border rounded-xl border border-border">
          {clients.map((c) => {
            const o = outcomeFor("phq9", c.phqHistory.map((p) => p.value));
            return (
              <div key={c.id} className="grid grid-cols-[1.4fr_1fr_5rem] items-center gap-3 px-3 py-2.5 text-sm md:grid-cols-[1.4fr_1.4fr_5rem_5rem]">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-accent text-xs font-medium">{c.initials}</span>
                  <span className="font-medium">{c.name}</span>
                </div>
                <OutcomeBadge outcome={o} />
                <span className="hidden text-xs text-muted-foreground md:block">PHQ-9 {c.phq9}</span>
                <Sparkline values={c.mood14} min={1} max={7} color={moodColor(c.mood14.filter(Boolean).slice(-1)[0] ?? 4, 0.6, 0.14)} className="h-6 w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
