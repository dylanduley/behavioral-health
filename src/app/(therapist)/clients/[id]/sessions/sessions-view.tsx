"use client";

import { sectionLabel, PageHeader } from "@/components/page-header";
import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, Label, Select, Textarea } from "@/components/ui/field";
import type { SessionFormat } from "@/lib/domain";
import { interventionOptions } from "@/lib/sessions";
import type { Client } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { shortDate, todayISO } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/components/toast";

const formats: SessionFormat[] = ["Video", "In person", "Phone"];

export function SessionsView({ client }: { client: Client }) {
  const { state, addSessionNote } = useStore();
  const { toast } = useToast();
  const notes = [...(state.sessionNotes[client.id] ?? [])].sort((a, b) => b.date.localeCompare(a.date));
  const [date, setDate] = useState("");
  useEffect(() => setDate(todayISO()), []);
  const [format, setFormat] = useState<SessionFormat>("Video");
  const [summary, setSummary] = useState("");
  const [observations, setObservations] = useState("");
  const [interventions, setInterventions] = useState<string[]>([]);
  const [plan, setPlan] = useState("");
  const [risk, setRisk] = useState(false);

  const toggle = (i: string) => setInterventions((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  return (
    <div className="space-y-8">
      <PageHeader
        back={{ href: `/clients/${client.id}`, label: client.name }}
        title="Session notes"
        description={`Private to you. ${client.name.split(" ")[0]} never sees these. Saved on this device only in the demo.`}
      />

      <div className="space-y-8 lg:grid lg:grid-cols-2 lg:items-start lg:gap-10 lg:space-y-0">
        <Card>
          <h2 className="text-lg font-semibold">New note</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="sd">Date</Label>
              <input id="sd" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 h-12 w-full rounded-2xl border border-border bg-surface px-4" />
            </div>
            <div>
              <Label htmlFor="sf">Format</Label>
              <Select id="sf" wrapperClassName="mt-2" value={format} onChange={(e) => setFormat(e.target.value as SessionFormat)}>
                {formats.map((f) => <option key={f}>{f}</option>)}
              </Select>
            </div>
          </div>
          <Label htmlFor="ss" className="mt-4">What happened</Label>
          <Textarea id="ss" value={summary} onChange={(e) => setSummary(e.target.value)} />
          <Label htmlFor="so" className="mt-4">Observations</Label>
          <Textarea id="so" className="min-h-20" value={observations} onChange={(e) => setObservations(e.target.value)} />
          <fieldset className="mt-4">
            <legend className="text-sm font-medium">Interventions used</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {interventionOptions.map((i) => <Chip key={i} selected={interventions.includes(i)} onClick={() => toggle(i)}>{i}</Chip>)}
            </div>
          </fieldset>
          <Label htmlFor="sp" className="mt-4">Plan for next time</Label>
          <Textarea id="sp" className="min-h-20" value={plan} onChange={(e) => setPlan(e.target.value)} />
          <label className="mt-4 flex items-center gap-3 text-sm">
            <input type="checkbox" className="size-5 accent-[var(--primary)]" checked={risk} onChange={(e) => setRisk(e.target.checked)} />
            Risk reviewed this session
          </label>
          <Button
            className="mt-5 w-full"
            disabled={!summary.trim()}
            onClick={() => {
              addSessionNote(client.id, { date: date || todayISO(), format, summary: summary.trim(), observations: observations.trim(), interventions, plan: plan.trim(), riskReviewed: risk });
              setSummary(""); setObservations(""); setInterventions([]); setPlan(""); setRisk(false);
              toast("Session note saved");
            }}
          >
            Save note
          </Button>
        </Card>

        <section aria-labelledby="tl">
          <h2 id="tl" className={sectionLabel}>Timeline</h2>
          {notes.length === 0 && <EmptyState className="mt-3" art="notes" title="No session notes yet">Your notes for this client will build a timeline here.</EmptyState>}
          <ol className="mt-3 space-y-3">
            {notes.map((n) => (
              <li key={n.id}>
                <Card className="p-4">
                  <p className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{shortDate(n.date)} · {n.format}</span>
                    {n.riskReviewed && <span className="flex items-center gap-1"><ShieldCheck aria-hidden size={14} /> Risk reviewed</span>}
                  </p>
                  <p className="mt-2">{n.summary}</p>
                  {n.observations && <p className="mt-2 text-sm"><span className="font-medium">Observations:</span> {n.observations}</p>}
                  {n.interventions.length > 0 && <p className="mt-2 text-sm"><span className="font-medium">Interventions:</span> {n.interventions.join(", ")}</p>}
                  {n.plan && <p className="mt-2 text-sm"><span className="font-medium">Plan:</span> {n.plan}</p>}
                </Card>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
