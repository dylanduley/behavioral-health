"use client";

import { sectionLabel, PageHeader } from "@/components/page-header";
import { useEffect, useState } from "react";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, Textarea } from "@/components/ui/field";
import { talkingPoints } from "@/lib/insights";
import { gad7Band, phq9Band } from "@/lib/scores";
import type { Client } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { useLiveClient } from "@/lib/use-live-client";
import { shortDate } from "@/lib/utils";
import { NextSession } from "@/components/next-session";

const trendWord = { up: "Brighter than last week", down: "Lower than last week", steady: "Steady" } as const;

export function PrepView({ client }: { client: Client }) {
  const d = useLiveClient(client);
  const { setAgendaCovered } = useStore();
  const first = client.name.split(" ")[0];
  const key = `steady-therapist-notes-${client.id}`;
  const [notes, setNotes] = useState("");

  useEffect(() => {
    try {
      setNotes(localStorage.getItem(key) ?? "");
    } catch {
      /* ignore */
    }
  }, [key]);

  const open = d.assignments.filter((a) => a.status !== "completed");
  const points = talkingPoints({
    trend: d.trend, checkedInDays: d.checkedInDays, item9: d.item9, phqDelta: d.phqDelta, gadDelta: d.gadDelta,
    openAssignments: open.length, newShared: d.shared.filter((s) => s.isNew).length,
    agendaOpen: d.agenda.filter((a) => !a.covered).length,
  });

  return (
    <div className="space-y-8">
      <PageHeader
        back={{ href: `/clients/${client.id}`, label: client.name }}
        eyebrow="Session prep"
        title={client.name}
        description={<>Next session <NextSession client={client} /> · Focus: {client.focus}</>}
        actions={<Button variant="outline" className="print:hidden" onClick={() => window.print()}><Printer aria-hidden size={16} /> Print</Button>}
      />

      {d.item9 && (
        <Card role="alert" className="border-danger"><p className="font-semibold">PHQ-9 item 9 endorsed on the most recent questionnaire.</p></Card>
      )}

      {d.sessionNotes[0] && (
        <section aria-labelledby="last">
          <h2 id="last" className={sectionLabel}>From last session ({shortDate(d.sessionNotes[0].date)})</h2>
          <Card className="mt-3 p-4">
            <p>{d.sessionNotes[0].summary}</p>
            {d.sessionNotes[0].plan && <p className="mt-2 text-sm"><span className="font-medium">Plan:</span> {d.sessionNotes[0].plan}</p>}
          </Card>
        </section>
      )}

      <section aria-labelledby="agenda">
        <h2 id="agenda" className={sectionLabel}>{first}&apos;s agenda</h2>
        {d.agenda.length === 0 ? (
          <p className="mt-2 text-muted-foreground">{first} has not added anything to discuss.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {d.agenda.map((a) => (
              <li key={a.id}>
                <Card className="flex items-center justify-between gap-4 p-4">
                  <span className={a.covered ? "text-muted-foreground line-through" : ""}>{a.text}</span>
                  {a.live ? (
                    <label className="flex shrink-0 items-center gap-2 text-sm print:hidden">
                      <input type="checkbox" className="size-4 accent-[var(--primary)]" checked={a.covered} onChange={(e) => setAgendaCovered(a.id, e.target.checked)} />
                      Covered
                    </label>
                  ) : null}
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="snap">
        <h2 id="snap" className={sectionLabel}>Since last session</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-4">
          <Card className="p-4"><p className="text-sm text-muted-foreground">Check-ins</p><p className="mt-1 text-2xl font-semibold">{d.checkedInDays} of 7</p></Card>
          <Card className="p-4"><p className="text-sm text-muted-foreground">Mood</p><p className="mt-1 font-semibold">{d.moodShared ? (d.trend ? trendWord[d.trend.direction] : "Not enough data") : "Not shared"}</p></Card>
          <Card className="p-4"><p className="text-sm text-muted-foreground">PHQ-9</p><p className="mt-1 text-2xl font-semibold">{d.phq}</p><p className="text-xs text-muted-foreground">{phq9Band(d.phq)}</p></Card>
          <Card className="p-4"><p className="text-sm text-muted-foreground">GAD-7</p><p className="mt-1 text-2xl font-semibold">{d.gad}</p><p className="text-xs text-muted-foreground">{gad7Band(d.gad)}</p></Card>
        </div>
      </section>

      <section aria-labelledby="points">
        <h2 id="points" className={sectionLabel}>Prompts to consider</h2>
        <p className="mt-1 text-sm text-muted-foreground">Generated from the data above to help you scan quickly. They are prompts, not recommendations, and your clinical judgment comes first.</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-6">
          {points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>

      <section aria-labelledby="newshared">
        <h2 id="newshared" className={sectionLabel}>Shared by {first}</h2>
        {d.shared.length === 0 ? (
          <p className="mt-2 text-muted-foreground">Nothing shared yet.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {d.shared.slice(0, 4).map((s) => (
              <li key={s.id}>
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground">{shortDate(s.date)} · {s.kind}{s.isNew ? " · New" : ""}</p>
                  <p className="mt-1 font-medium">{s.title}</p>
                  <p className="mt-1">{s.excerpt}</p>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="open">
        <h2 id="open" className={sectionLabel}>Open assignments</h2>
        {open.length === 0 ? (
          <p className="mt-2 text-muted-foreground">Nothing open.</p>
        ) : (
          <ul className="mt-2 space-y-1">{open.map((a) => <li key={a.id}>{a.title} <span className="text-muted-foreground">· due {shortDate(a.due)}</span></li>)}</ul>
        )}
      </section>

      {d.assignments.some((x) => x.response?.shared) && (
        <section aria-labelledby="answers">
          <h2 id="answers" className={sectionLabel}>Answers to your assignments</h2>
          <ul className="mt-2 space-y-3">
            {d.assignments.filter((x) => x.response?.shared).map((x) => (
              <li key={x.id} className="rounded-xl bg-muted px-4 py-3">
                <p className="text-sm font-medium">{x.title} · {shortDate(x.response!.date)}</p>
                <p className="mt-1 whitespace-pre-wrap">{x.response!.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="notes">
        <h2 id="notes" className={sectionLabel}>My session notes</h2>
        <p className="text-sm text-muted-foreground">Private to you. Saved on this device only in the demo.</p>
        <Label htmlFor="sn" className="sr-only">Session notes</Label>
        <Textarea
          id="sn"
          value={notes}
          className="min-h-40"
          onChange={(e) => {
            setNotes(e.target.value);
            try { localStorage.setItem(key, e.target.value); } catch { /* ignore */ }
          }}
        />
      </section>
    </div>
  );
}
