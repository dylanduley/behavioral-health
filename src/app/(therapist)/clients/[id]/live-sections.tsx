"use client";

import { sectionLabel } from "@/components/page-header";
import Link from "next/link";
import { AlertTriangle, CalendarCheck2, CheckCircle2, ClipboardCheck, Circle, Clock, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { MetricCard } from "@/components/metric-card";
import { NotesThread } from "@/components/notes-thread";
import { OutcomeBadge } from "@/components/outcome-badge";
import { TrendChart } from "@/components/charts/trend-chart";
import { trendMessageClinician } from "@/lib/insights";
import { gad7Band, phq9Band } from "@/lib/scores";
import type { Client } from "@/lib/seed";
import { useLiveClient } from "@/lib/use-live-client";
import { shortDate } from "@/lib/utils";

const statusIcon = {
  completed: { Icon: CheckCircle2, label: "Completed" },
  "in-progress": { Icon: Clock, label: "In progress" },
  assigned: { Icon: Circle, label: "Not started" },
} as const;

export function ClientLiveSections({ client }: { client: Client }) {
  const d = useLiveClient(client);
  const first = client.name.split(" ")[0];

  return (
    <div className="space-y-10">
      {d.item9 && (
        <Card role="alert" className="flex items-start gap-3 border-danger">
          <AlertTriangle aria-hidden className="mt-0.5 shrink-0 text-danger" />
          <div>
            <p className="font-semibold">PHQ-9 item 9 endorsed</p>
            <p className="text-sm text-muted-foreground">
              {first} reported thoughts of being better off dead or of self-harm on their most recent PHQ-9. Review risk and their safety plan.
              This demo does not contact anyone automatically.
            </p>
          </div>
        </Card>
      )}

      {d.agenda.some((a) => !a.covered) && (
        <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
          <p><strong>{d.agenda.filter((a) => !a.covered).length}</strong> {d.agenda.filter((a) => !a.covered).length === 1 ? "item" : "items"} on {first}&apos;s agenda for the next session.</p>
          <Link href={`/clients/${client.id}/prep`} className="text-sm font-medium text-primary hover:underline">Open session prep</Link>
        </Card>
      )}

      <div id="overview" className="grid scroll-mt-24 gap-3 md:grid-cols-3">
        <MetricCard
          title="Check-ins"
          icon={CalendarCheck2}
          value={d.checkedInDays}
          unit="of 7 days"
          caption={`${client.adherence}% over 14 days`}
        />
        <MetricCard
          title="PHQ-9"
          icon={ClipboardCheck}
          value={d.phq}
          caption={
            <>
              {phq9Band(d.phq)}{d.phqDelta !== null && d.phqDelta !== 0 ? ` · ${d.phqDelta > 0 ? "+" : ""}${d.phqDelta} since last` : ""}
              <OutcomeBadge outcome={d.phqOutcome} className="mt-2" />
              <span className="mt-1 block">{d.phqOutcome.detail}</span>
            </>
          }
        />
        <MetricCard
          title="GAD-7"
          icon={ClipboardCheck}
          value={d.gad}
          caption={
            <>
              {gad7Band(d.gad)}{d.gadDelta !== null && d.gadDelta !== 0 ? ` · ${d.gadDelta > 0 ? "+" : ""}${d.gadDelta} since last` : ""}
              <OutcomeBadge outcome={d.gadOutcome} className="mt-2" />
              <span className="mt-1 block">{d.gadOutcome.detail}</span>
            </>
          }
        />
      </div>
      {d.assessmentsPaused && (
        <p className="-mt-4 flex items-center gap-1.5 text-sm text-muted-foreground"><Lock aria-hidden size={14} /> {first} has paused sharing new questionnaire results. Scores above are from earlier sessions.</p>
      )}

      <Card>
        <h2 className="text-lg font-semibold">Mood, last 14 days</h2>
        {d.moodShared ? (
          <>
            <p className="text-sm text-muted-foreground">{trendMessageClinician(d.trend)}</p>
            <div className="mt-3 max-w-2xl">
              <TrendChart data={d.moodData} min={1} max={7} ticks={[1, 4, 7]} moodColors ariaLabel={`Mood for ${client.name} over the last 14 days on a scale of 1 to 7`} />
            </div>
          </>
        ) : (
          <p className="mt-2 flex items-center gap-2 text-muted-foreground">
            <Lock aria-hidden size={16} /> {first} has paused sharing mood check-ins. You can talk about it at the next session.
          </p>
        )}
      </Card>

      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold">PHQ-9 over time</h2>
          <TrendChart data={d.phqHistory} min={0} max={27} ticks={[0, 10, 20]} threshold={{ value: 10, label: "10" }} ariaLabel={`PHQ-9 scores for ${client.name}, latest ${d.phq}`} />
        </Card>
        <Card>
          <h2 className="text-lg font-semibold">GAD-7 over time</h2>
          <TrendChart data={d.gadHistory} min={0} max={21} ticks={[0, 10, 20]} threshold={{ value: 10, label: "10" }} ariaLabel={`GAD-7 scores for ${client.name}, latest ${d.gad}`} />
        </Card>
      </div>

      <section aria-labelledby="homework" className="scroll-mt-24">
        <h2 id="homework" className={sectionLabel}>Assigned work</h2>
        {d.assignments.length === 0 ? (
          <p className="mt-2 text-muted-foreground">Nothing assigned.</p>
        ) : (
          <Card className="mt-3 divide-y divide-border p-0">
            {d.assignments.map((a) => {
              const { Icon, label } = statusIcon[a.status];
              return (
                <div key={a.id} className="flex items-start justify-between gap-4 p-4">
                  <div className="min-w-0">
                    <p className="font-medium">{a.title}{a.kind === "custom" && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs font-medium">Custom</span>}</p>
                    <p className="text-sm text-muted-foreground">Due {shortDate(a.due)}</p>
                    {a.instructions && <p className="mt-1 text-sm text-muted-foreground">You asked: {a.instructions}</p>}
                    {a.response && (a.response.shared ? (
                      <blockquote className="mt-2 rounded-xl bg-muted px-3 py-2 text-sm">
                        <span className="block text-xs font-medium text-muted-foreground">{first}&apos;s answer · {shortDate(a.response.date)}</span>
                        <span className="whitespace-pre-wrap">{a.response.text}</span>
                      </blockquote>
                    ) : (
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground"><Lock aria-hidden size={14} /> {first} answered but kept it private.</p>
                    ))}
                  </div>
                  <span className="flex items-center gap-1.5 text-sm"><Icon aria-hidden size={16} /> {label}</span>
                </div>
              );
            })}
          </Card>
        )}
        <p className="mt-3 text-sm"><Link href="/assignments" className="font-medium text-primary hover:underline">Assign something new</Link></p>
      </section>

      <section aria-labelledby="shared" className="scroll-mt-24">
        <h2 id="shared" className={sectionLabel}>Shared by {first}</h2>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground"><Lock aria-hidden size={14} /> Only items the client chose to share appear here.</p>
        {d.shared.length === 0 ? (
          <p className="mt-3 text-muted-foreground">No shared entries yet.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {d.shared.map((s) => (
              <li key={s.id}>
                <Card className="p-4">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    {shortDate(s.date)} · {s.kind}
                    {s.isNew && <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-foreground">New</span>}
                  </p>
                  <p className="mt-1 font-medium">{s.title}</p>
                  <p className="mt-1">{s.excerpt}</p>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="notes" className="scroll-mt-24">
        <h2 id="notes" className={sectionLabel}>Messages with {first}</h2>
        <div className="mt-3"><NotesThread viewer="therapist" otherName={first} clientId={client.id} /></div>
      </section>
    </div>
  );
}
