"use client";

import { BackLink, pageTitle } from "@/components/page-header";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { goalProgress } from "@/lib/goals";
import { gad7Band, phq9Band } from "@/lib/scores";
import type { Client } from "@/lib/seed";
import { useLiveClient } from "@/lib/use-live-client";
import { shortDate, todayISO } from "@/lib/utils";

export function SummaryView({ client }: { client: Client }) {
  const d = useLiveClient(client);
  const last = d.sessionNotes[0];

  return (
    <div className="max-w-2xl space-y-8">
      <div className="flex items-center justify-between print:hidden">
        <BackLink href={`/clients/${client.id}`} label={client.name} />
        <Button variant="outline" size="sm" onClick={() => window.print()}><Printer aria-hidden size={16} /> Print or save as PDF</Button>
      </div>

      <header className="border-b border-border pb-4">
        <p className="text-sm text-muted-foreground">Progress summary · <span suppressHydrationWarning>{shortDate(todayISO())}</span> · Synthetic demo data</p>
        <h1 className={pageTitle}>{client.name}</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">{client.pronouns} · Client since {client.since} · Focus: {client.focus}</p>
      </header>

      <section aria-labelledby="meas">
        <h2 id="meas" className="text-lg font-semibold">Measures</h2>
        <table className="mt-2 w-full text-left text-sm">
          <thead className="text-muted-foreground"><tr><th scope="col" className="py-1 font-medium">Measure</th><th scope="col" className="py-1 font-medium">Latest</th><th scope="col" className="py-1 font-medium">Change</th><th scope="col" className="py-1 font-medium">Status</th></tr></thead>
          <tbody>
            <tr className="border-t border-border"><th scope="row" className="py-2 font-medium">PHQ-9</th><td>{d.phq} ({phq9Band(d.phq)})</td><td>{d.phqOutcome.detail}</td><td>{d.phqOutcome.label}</td></tr>
            <tr className="border-t border-border"><th scope="row" className="py-2 font-medium">GAD-7</th><td>{d.gad} ({gad7Band(d.gad)})</td><td>{d.gadOutcome.detail}</td><td>{d.gadOutcome.label}</td></tr>
          </tbody>
        </table>
        {d.item9 && <p className="mt-2 font-medium">PHQ-9 item 9 was endorsed on the most recent questionnaire.</p>}
      </section>

      <section aria-labelledby="eng">
        <h2 id="eng" className="text-lg font-semibold">Engagement</h2>
        <p className="mt-1 text-sm">Checked in {d.checkedInDays} of the last 7 days. {d.exercisesThisWeek} exercises completed this week. {d.assignments.filter((a) => a.status !== "completed").length} assignments open.</p>
      </section>

      {d.goals.length > 0 && (
        <section aria-labelledby="gl">
          <h2 id="gl" className="text-lg font-semibold">Treatment goals</h2>
          <ul className="mt-1 space-y-1 text-sm">
            {d.goals.map((g) => <li key={g.id}>{g.title}: {goalProgress(g).done} of {goalProgress(g).total} steps{g.achieved ? " (reached)" : ""}</li>)}
          </ul>
        </section>
      )}

      {last && (
        <section aria-labelledby="ls">
          <h2 id="ls" className="text-lg font-semibold">Most recent session ({shortDate(last.date)})</h2>
          <p className="mt-1 text-sm">{last.summary}</p>
          {last.plan && <p className="mt-1 text-sm"><span className="font-medium">Plan:</span> {last.plan}</p>}
        </section>
      )}

      <p className="border-t border-border pt-4 text-xs text-muted-foreground">
        Includes only what the client has chosen to share. Outcome labels use configurable demo thresholds and support, but do not replace, clinical judgment.
      </p>
    </div>
  );
}
