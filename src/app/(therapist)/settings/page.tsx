"use client";

import { PageHeader, Section } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DEFAULT_OUTCOME_SETTINGS } from "@/lib/outcomes";
import { clients } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { useLiveClients } from "@/lib/use-live-client";

function NumberField({ id, label, help, value, min, max, step = 1, onChange }: { id: string; label: string; help: string; value: number; min: number; max: number; step?: number; onChange: (n: number) => void }) {
  return (
    <li className="flex items-center gap-4 px-4 py-3.5">
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="block font-medium leading-snug">{label}</label>
        <p className="mt-0.5 text-sm text-muted-foreground">{help}</p>
      </div>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => { const n = Number(e.target.value); if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n))); }}
        className="h-10 w-20 shrink-0 rounded-xl border border-border bg-background px-3 text-right tabular-nums transition-colors hover:border-foreground/30 focus:border-primary"
      />
    </li>
  );
}

const good = new Set(["response", "remission", "improving"]);

export default function SettingsPage() {
  const { state, setClinic } = useStore();
  const c = state.clinic;
  const live = useLiveClients(clients);
  const worsening = live.filter(({ data }) => data.phqOutcome.status === "worsening" || data.gadOutcome.status === "worsening").length;
  const improving = live.filter(({ data }) => good.has(data.phqOutcome.status) || good.has(data.gadOutcome.status)).length;
  const quiet = live.filter(({ data }) => data.quietDays !== null && data.quietDays >= c.lowEngagementDays).length;

  return (
    <div className="space-y-10">
      <PageHeader
        title="Settings"
        description="Clinic-wide thresholds. Changes update outcome labels everywhere right away."
        actions={<Button variant="outline" onClick={() => setClinic({ ...DEFAULT_OUTCOME_SETTINGS, lowEngagementDays: 5 })}>Restore defaults</Button>}
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start lg:gap-x-8">
        <div className="space-y-10">
          <Section id="outcomes" title="Outcome labels">
            <ul className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface">
              <NumberField id="rd" label="Response: drop from baseline (%)" help="A score that falls by at least this much is labeled Responding." value={Math.round(c.responseDrop * 100)} min={10} max={90} step={5} onChange={(n) => setClinic({ responseDrop: n / 100 })} />
              <NumberField id="pw" label="PHQ-9 worsening (points)" help="A rise of at least this many points is labeled Worsening." value={c.phqWorsen} min={1} max={15} onChange={(n) => setClinic({ phqWorsen: n })} />
              <NumberField id="gw" label="GAD-7 worsening (points)" help="A rise of at least this many points is labeled Worsening." value={c.gadWorsen} min={1} max={15} onChange={(n) => setClinic({ gadWorsen: n })} />
              <NumberField id="pm" label="PHQ-9 meaningful improvement (points)" help="A drop of at least this many points is labeled Improving." value={c.phqMeaningful} min={1} max={15} onChange={(n) => setClinic({ phqMeaningful: n })} />
              <NumberField id="gm" label="GAD-7 meaningful improvement (points)" help="A drop of at least this many points is labeled Improving." value={c.gadMeaningful} min={1} max={15} onChange={(n) => setClinic({ gadMeaningful: n })} />
            </ul>
          </Section>
          <Section id="engagement" title="Engagement">
            <ul className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface">
              <NumberField id="qd" label="Quiet client alert (days)" help="Show a note on the client page after this many days with no check-in or exercise." value={c.lowEngagementDays} min={2} max={30} onChange={(n) => setClinic({ lowEngagementDays: n })} />
            </ul>
          </Section>
        </div>

        <Section id="preview" title="With these settings" description="Updates as you change a number.">
          <Card className="lg:sticky lg:top-6">
            <div role="status" aria-live="polite"><dl className="divide-y divide-border">
              {[
                ["Scores worsening", worsening],
                ["Improving or responding", improving],
                ["Quiet clients", quiet],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-2xl font-semibold tabular-nums">{v}<span className="ml-1 text-sm font-normal text-muted-foreground">of {live.length}</span></dd>
                </div>
              ))}
            </dl></div>
            <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">Defaults follow common conventions and are demo values. A real product would have them clinically reviewed.</p>
          </Card>
        </Section>
      </div>
    </div>
  );
}
