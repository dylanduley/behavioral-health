"use client";

import { useState } from "react";
import { Lock, Share2 } from "lucide-react";
import { Sparkline } from "@/components/charts/sparkline";
import { Switch } from "@/components/ui/field";
import { moodColor } from "@/lib/mood-color";
import { clients } from "@/lib/seed";

type Key = "mood" | "records" | "journal";

const rows: { key: Key; title: string; help: string }[] = [
  { key: "mood", title: "Mood check-ins", help: "Ratings, feeling words and tags." },
  { key: "records", title: "Thought records", help: "Including your balanced thought." },
  { key: "journal", title: "Journal entries", help: "Off by default. Share one at a time if you like." },
];

function Row({ shared, title, children }: { shared: boolean; title: string; children: React.ReactNode }) {
  return (
    <li className="rounded-2xl border border-border bg-background p-4 transition-colors duration-300">
      <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
        {shared ? <Share2 aria-hidden size={12} className="text-primary" /> : <Lock aria-hidden size={12} />}
        {title} · {shared ? "Shared" : "Not shared"}
      </p>
      {shared ? children : <p className="mt-1 text-sm text-muted-foreground">Only you can see this.</p>}
    </li>
  );
}

export function SharingDemo() {
  const [on, setOn] = useState<Record<Key, boolean>>({ mood: true, records: true, journal: false });
  const toggle = (k: Key) => (v: boolean) => setOn((s) => ({ ...s, [k]: v }));
  const alex = clients[0];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <p className="text-sm font-medium text-primary">You, in the client app</p>
        <h3 className="mt-1 text-xl font-semibold">Sharing with your therapist</h3>
        <ul className="mt-4 divide-y divide-border">
          {rows.map((r) => (
            <li key={r.key} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="font-medium">{r.title}</p>
                <p className="text-sm text-muted-foreground">{r.help}</p>
              </div>
              <Switch checked={on[r.key]} onChange={toggle(r.key)} label={`Share ${r.title.toLowerCase()} (demo)`} />
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-border bg-muted/60 p-6">
        <p className="text-sm font-medium text-primary">Your therapist, on their dashboard</p>
        <h3 className="mt-1 text-xl font-semibold">What they see right now</h3>
        <ul className="mt-4 space-y-3" aria-live="polite">
          <Row shared={on.mood} title="Mood">
            <Sparkline values={alex.mood14} min={1} max={7} color={moodColor(5, 0.6, 0.14)} className="mt-2 h-10 w-full" />
            <p className="mt-1 text-sm">Steady, a little brighter than last week.</p>
          </Row>
          <Row shared={on.records} title="Thought record">
            <p className="mt-1 text-sm">&ldquo;I sounded unprepared.&rdquo; Balanced view: &ldquo;I was nervous but clear.&rdquo; Intensity 70% → 35%.</p>
          </Row>
          <Row shared={on.journal} title="Journal">
            <p className="mt-1 text-sm">&ldquo;Coffee on the porch before work. I wasn&apos;t rushing for once.&rdquo;</p>
          </Row>
        </ul>
      </div>
    </div>
  );
}
