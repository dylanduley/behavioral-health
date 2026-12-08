"use client";

import { sectionLabel, pageTitle, BackLink } from "@/components/page-header";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, Slider, TextInput } from "@/components/ui/field";
import { useStore } from "@/lib/store";
import { shortDate } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";

const ideas = ["Walk around the block", "Call a friend", "Cook something simple", "Tidy one small space", "Listen to an album"];

export default function BehavioralActivationPage() {
  const { state, addActivity, completeActivity } = useStore();
  const [title, setTitle] = useState("");
  const [predicted, setPredicted] = useState(5);
  const [rating, setRating] = useState<Record<string, number>>({});

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <BackLink href="/exercises" label="Exercises" className="mb-3" />
        <h1 className={pageTitle}>Plan a good thing</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">Pick something small. Guess how much you will enjoy it, then compare afterwards.</p>
      </div>

      <Card>
        <Label htmlFor="title">What will you do?</Label>
        <TextInput id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <div className="mt-3 flex flex-wrap gap-2">
          {ideas.map((i) => (
            <button key={i} type="button" onClick={() => setTitle(i)} className="rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted">{i}</button>
          ))}
        </div>
        <Label htmlFor="pred" className="mt-5">How much do you expect to enjoy it? {predicted}/10</Label>
        <Slider id="pred" min={0} max={10} value={predicted} onChange={(e) => setPredicted(Number(e.target.value))} />
        <Button className="mt-4 w-full" disabled={!title.trim()} onClick={() => { addActivity(title.trim(), predicted); setTitle(""); setPredicted(5); }}>
          Add to my plan
        </Button>
      </Card>

      <section aria-labelledby="plan">
        <h2 id="plan" className={sectionLabel}>My plan</h2>
        {state.activities.length === 0 && <EmptyState className="mt-3" art="plan" title="Nothing planned yet">Add one small thing above. Planning it is already a good start.</EmptyState>}
        <ul className="mt-3 space-y-3">
          {state.activities.map((a) => (
            <li key={a.id}>
              <Card className="p-4">
                <p className="font-medium">{a.title}</p>
                <p className="text-sm text-muted-foreground">Planned {shortDate(a.date)} · expected {a.predicted}/10</p>
                {a.done ? (
                  <p className="mt-2 flex items-center gap-1.5 text-sm" role="status">
                    <Check aria-hidden size={16} className="text-primary" />
                    Actual {a.actual}/10. {(a.actual ?? 0) > a.predicted ? "Better than you expected." : a.actual === a.predicted ? "About what you expected." : "Lower than expected, which is worth noting."}
                  </p>
                ) : (
                  <div className="mt-3">
                    <Label htmlFor={`r-${a.id}`}>How was it really? {rating[a.id] ?? 5}/10</Label>
                    <Slider id={`r-${a.id}`} min={0} max={10} value={rating[a.id] ?? 5} onChange={(e) => setRating({ ...rating, [a.id]: Number(e.target.value) })} />
                    <Button size="sm" variant="soft" onClick={() => completeActivity(a.id, rating[a.id] ?? 5)}>I did it</Button>
                  </div>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
