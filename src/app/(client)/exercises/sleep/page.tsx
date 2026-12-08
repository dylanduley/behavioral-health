"use client";

import { sectionLabel, pageTitle, BackLink } from "@/components/page-header";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, Label, TextInput } from "@/components/ui/field";
import { useStore } from "@/lib/store";
import { formatClock, formatHours, hoursSlept } from "@/lib/sleep";
import { shortDate, todayISO } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/components/toast";

const qualityLabels = ["", "Very poor", "Poor", "Okay", "Good", "Great"];

export default function SleepPage() {
  const { state, addSleepLog } = useStore();
  const { toast } = useToast();
  const [bedtime, setBedtime] = useState("23:00");
  const [wake, setWake] = useState("07:00");
  const [quality, setQuality] = useState(3);
  const [saved, setSaved] = useState(false);

  const recent = [...state.sleepLogs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7);
  const avg = recent.length ? recent.reduce((t, l) => t + hoursSlept(l.bedtime, l.wake), 0) / recent.length : null;

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <BackLink href="/exercises" label="Exercises" className="mb-3" />
        <h1 className={pageTitle}>Sleep diary</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">Log last night. A week or two of notes can show patterns that are hard to see day to day.</p>
      </div>

      <Card>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="bed">Bedtime</Label>
            <TextInput id="bed" type="time" value={bedtime} onChange={(e) => setBedtime(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="wake">Woke up</Label>
            <TextInput id="wake" type="time" value={wake} onChange={(e) => setWake(e.target.value)} />
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">About {formatHours(hoursSlept(bedtime, wake))} in bed.</p>
        <fieldset className="mt-5">
          <legend className="text-sm font-medium">How did you sleep?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((q) => (
              <Chip key={q} selected={quality === q} onClick={() => setQuality(q)}>{qualityLabels[q]}</Chip>
            ))}
          </div>
        </fieldset>
        <Button
          className="mt-5 w-full"
          onClick={() => { addSleepLog({ date: todayISO(), bedtime, wake, quality }); setSaved(true); toast("Night logged"); }}
        >
          Save last night
        </Button>
        {saved && <p role="status" className="mt-3 text-sm">Saved. Logging again today replaces this entry.</p>}
      </Card>

      <section aria-labelledby="recent">
        <h2 id="recent" className={sectionLabel}>Recent nights</h2>
        {avg !== null && <p className="mt-1 text-sm text-muted-foreground">Average {formatHours(avg)} over the last {recent.length} {recent.length === 1 ? "night" : "nights"}.</p>}
        {recent.length === 0 && <EmptyState className="mt-3" art="sleep" title="No nights logged yet">Log last night above. A week of notes is enough to start seeing patterns.</EmptyState>}
        <ul className="mt-3 space-y-2">
          {recent.map((l) => (
            <li key={l.id}>
              <Card className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium">{shortDate(l.date)}</p>
                  <p className="text-sm text-muted-foreground">{formatClock(l.bedtime)} to {formatClock(l.wake)}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-medium">{formatHours(hoursSlept(l.bedtime, l.wake))}</p>
                  <p className="text-muted-foreground">{qualityLabels[l.quality]}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
