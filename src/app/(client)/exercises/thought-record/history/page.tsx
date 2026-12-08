"use client";

import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { Plus, Lock, Share2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/field";
import { distortionById, distortionNames } from "@/lib/distortions";
import { useStore } from "@/lib/store";
import { average, shortDate } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";

export default function ThoughtRecordHistoryPage() {
  const { state, ready, setRecordShared } = useStore();
  const records = [...state.thoughtRecords].sort((a, b) => b.date.localeCompare(a.date));

  const trapCounts = new Map<string, number>();
  records.forEach((r) => (r.distortions ?? []).forEach((id) => trapCounts.set(id, (trapCounts.get(id) ?? 0) + 1)));
  const topTraps = [...trapCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const relief = records.length ? Math.round(average(records.map((r) => r.before - r.after))) : null;

  return (
    <div className="max-w-2xl space-y-8">
      <PageHeader
        back={{ href: "/exercises", label: "Exercises" }}
        title="Past thought records"
        description="Patterns show up over time. Notice which traps you reach for most."
        actions={<Link href="/exercises/thought-record" className={buttonVariants()}><Plus aria-hidden size={16} /> New thought record</Link>}
      />

      {ready && records.length === 0 ? (
        <EmptyState art="records" title="No records yet">
          Your first one will show up here. <Link href="/exercises/thought-record" className="font-medium text-primary hover:underline">Start a thought record</Link>
        </EmptyState>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Card className="p-4"><p className="text-sm text-muted-foreground">Records</p><p className="mt-1 text-3xl font-semibold">{records.length}</p></Card>
            <Card className="p-4"><p className="text-sm text-muted-foreground">Average relief</p><p className="mt-1 text-3xl font-semibold">{relief ?? 0}<span className="text-base font-normal text-muted-foreground"> points</span></p></Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Most common traps</p>
              {topTraps.length === 0 ? (
                <p className="mt-1 text-sm">None tagged yet</p>
              ) : (
                <ul className="mt-1 text-sm">{topTraps.map(([id, n]) => <li key={id}>{distortionById[id]?.name} <span className="text-muted-foreground">×{n}</span></li>)}</ul>
              )}
            </Card>
          </div>

          <ul className="space-y-3">
            {records.map((r) => {
              const traps = distortionNames(r.distortions);
              const shared = r.shared && state.sharing.thoughtRecords;
              return (
                <li key={r.id}>
                  <Card className="p-0">
                    <details className="group">
                      <summary className="cursor-pointer list-none p-4">
                        <p className="flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
                          <span>{shortDate(r.date)}</span>
                          <span>{r.emotion} {r.before}% → {r.after}%</span>
                          <span className="flex items-center gap-1">{shared ? <><Share2 aria-hidden size={12} /> Shared</> : <><Lock aria-hidden size={12} /> Private</>}</span>
                        </p>
                        <p className="mt-1 font-medium">{r.situation}</p>
                        {traps.length > 0 && (
                          <p className="mt-2 flex flex-wrap gap-1.5">
                            {traps.map((t) => <span key={t} className="rounded-full bg-accent px-2.5 py-0.5 text-xs">{t}</span>)}
                          </p>
                        )}
                        <span className="mt-2 inline-block text-sm text-primary group-open:hidden">Show details</span>
                      </summary>
                      <div className="space-y-3 border-t border-border p-4 text-sm">
                        <div><p className="font-medium">Thought</p><p>{r.thought}</p></div>
                        <div><p className="font-medium">Evidence for</p><p>{r.evidenceFor}</p></div>
                        <div><p className="font-medium">Evidence against</p><p>{r.evidenceAgainst}</p></div>
                        <div><p className="font-medium">Balanced view</p><p>{r.balanced}</p></div>
                        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                          <p>Share this record with my therapist</p>
                          <Switch checked={r.shared} onChange={(v) => setRecordShared(r.id, v)} label={`Share the record from ${shortDate(r.date)}`} />
                        </div>
                        {r.shared && !state.sharing.thoughtRecords && (
                          <p className="text-muted-foreground">Thought record sharing is turned off in your profile, so your therapist cannot see this yet.</p>
                        )}
                      </div>
                    </details>
                  </Card>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
