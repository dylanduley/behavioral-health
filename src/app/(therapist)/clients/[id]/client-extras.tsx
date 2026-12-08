"use client";

import { sectionLabel } from "@/components/page-header";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, TextInput } from "@/components/ui/field";
import { goalProgress } from "@/lib/goals";
import { programStatus } from "@/lib/programs";
import { formatHours } from "@/lib/sleep";
import type { Client } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { useLiveClient } from "@/lib/use-live-client";
import { todayISO } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/components/toast";

export function ClientExtras({ client }: { client: Client }) {
  const d = useLiveClient(client);
  const { toast } = useToast();
  const { state, addGoalFor, addGoalStepFor } = useStore();
  const [title, setTitle] = useState("");
  const [stepText, setStepText] = useState<Record<string, string>>({});
  const first = client.name.split(" ")[0];
  const prog = programStatus(d.program, todayISO(), d.live ? state.completions : null);
  const quietLimit = state.clinic.lowEngagementDays;

  return (
    <div className="space-y-10">

      {d.quietDays !== null && d.quietDays >= quietLimit && (
        <Card role="status" className="border-warm">
          <p className="font-semibold">Quiet for {d.quietDays} days</p>
          <p className="text-sm text-muted-foreground">{first} has not checked in or done an exercise for at least {quietLimit} days. A short message might help.</p>
        </Card>
      )}

      {(
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-8">
          <section aria-labelledby="goals" className="scroll-mt-24">
            <h2 id="goals" className={sectionLabel}>Treatment goals</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">Shared with {first}. They see these on their Goals page and can add their own.</p>
            <div className="mt-3 space-y-3">
              {d.goals.length === 0 && <EmptyState art="goals" title="No goals yet">Add one below to start tracking progress together.</EmptyState>}
              {d.goals.map((g) => {
                const p = goalProgress(g);
                return (
                  <Card key={g.id} className="p-4">
                    <p className="font-medium">{g.title}</p>
                    <p className="text-xs text-muted-foreground">{g.createdBy === "therapist" ? "Added by you" : `Added by ${first}`} · {p.done} of {p.total} steps{g.achieved ? " · Reached" : ""}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-border" role="progressbar" aria-label={`${g.title} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.pct}>
                      <div className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out" style={{ width: `${p.pct}%` }} />
                    </div>
                    <ul className="mt-2 space-y-1 text-sm">
                      {g.steps.map((s) => <li key={s.id} className={s.done ? "text-muted-foreground line-through" : ""}>{s.done ? "Done: " : ""}{s.text}</li>)}
                    </ul>
                    <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); const t = (stepText[g.id] ?? "").trim(); if (!t) { toast("Type a step first. There is nothing to add yet."); return; } addGoalStepFor(client.id, g.id, t); setStepText({ ...stepText, [g.id]: "" }); }}>
                      <TextInput aria-label={`Add a step to ${g.title}`} className="mt-0 h-10" placeholder="Add a step" value={stepText[g.id] ?? ""} onChange={(e) => setStepText({ ...stepText, [g.id]: e.target.value })} />
                      <Button type="submit" size="sm" variant="soft" aria-label="Add step"><Plus aria-hidden size={16} /></Button>
                    </form>
                  </Card>
                );
              })}
              <Card className="p-4">
                <Label htmlFor="newgoal">Add a goal for {first}</Label>
                <TextInput id="newgoal" value={title} onChange={(e) => setTitle(e.target.value)} />
                <Button className="mt-3" size="sm" disabled={!title.trim()} onClick={() => { addGoalFor(client.id, { title: title.trim(), createdBy: "therapist", steps: [] }); setTitle(""); }}>Add goal</Button>
              </Card>
            </div>
          </section>

          <section aria-labelledby="prog" className="space-y-4">
            <div>
              <h2 id="prog" className={sectionLabel}>Program and sleep</h2>
              <Card className="mt-3 p-4">
                {prog ? (
                  <>
                    <p className="font-medium">{prog.program.name}</p>
                    <p className="text-sm text-muted-foreground">Week {prog.week} of {prog.total}: {prog.title}</p>
                    <ul className="mt-2 text-sm">
                      {prog.items.map((it) => <li key={it.kind}>{it.done === null ? "" : it.done ? "Done this week: " : "Not yet this week: "}{it.kind.replace("-", " ")}</li>)}
                    </ul>
                  </>
                ) : (
                  <p className="text-muted-foreground">Not enrolled in a program. You can assign one from <Link href="/assignments" className="underline">Assignments</Link>.</p>
                )}
              </Card>
              <Card className="mt-3 p-4">
                <p className="text-sm text-muted-foreground">Average sleep, last 7 logged nights</p>
                <p className="mt-1 text-2xl font-semibold">{d.sleepAvg === null ? "No data" : formatHours(d.sleepAvg)}</p>
              </Card>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
