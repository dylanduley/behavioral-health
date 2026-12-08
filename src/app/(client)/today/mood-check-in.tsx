"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, Label, Slider, Textarea } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { MoodBlob } from "@/components/mood-blob";
import { contextTags, feelingGroups } from "@/lib/exercises";
import { moodLabels, type Mood } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { todayISO } from "@/lib/utils";

export function MoodCheckIn() {
  const { state, addCheckIn, ready } = useStore();
  const existing = state.checkIns.find((c) => c.date === todayISO());

  const [editing, setEditing] = useState(false);
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState(4);
  const [feelings, setFeelings] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  if (!ready) return <Skeleton className="h-64" />;

  if (existing && !editing) {
    return (
      <Card className="flex items-center gap-4">
        <span className="pop shrink-0"><MoodBlob mood={existing.mood} size={72} /></span>
        <div className="flex-1" role="status">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Check aria-hidden size={14} className="pop" /> Checked in today
          </p>
          <p className="text-lg font-semibold">{moodLabels[existing.mood as Mood]}</p>
          {existing.feelings.length > 0 && <p className="text-sm text-muted-foreground">{existing.feelings.join(", ")}</p>}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setMood(existing.mood);
            setFeelings(existing.feelings);
            setTags(existing.tags);
            setNote(existing.note ?? "");
            setStep(0);
            setEditing(true);
          }}
        >
          Edit
        </Button>
      </Card>
    );
  }

  const save = () => {
    addCheckIn({ mood, feelings, tags, note: note.trim() || undefined });
    setEditing(false);
  };

  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground" aria-live="polite">Check-in · Step {step + 1} of 3</p>
        <div aria-hidden className="flex w-20 gap-1">{[0, 1, 2].map((i) => <span key={i} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-primary" : "bg-border"}`} />)}</div>
      </div>

      {step === 0 && (
        <div>
          <h2 className="mt-3 font-display text-2xl tracking-tight">How are you feeling right now?</h2>
          <div className="my-4"><MoodBlob mood={mood} /></div>
          <p className="text-center text-xl font-semibold" aria-live="polite">{moodLabels[mood as Mood]}</p>
          <Label htmlFor="mood" className="sr-only">Mood from very unpleasant to very pleasant</Label>
          <Slider
            id="mood"
            min={1}
            max={7}
            step={1}
            value={mood}
            aria-valuetext={moodLabels[mood as Mood]}
            onChange={(e) => setMood(Number(e.target.value))}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Very unpleasant</span><span>Very pleasant</span>
          </div>
          <Button className="mt-6 w-full" onClick={() => setStep(1)}>Next</Button>
        </div>
      )}

      {step === 1 && (
        <div>
          <h2 className="mt-3 font-display text-2xl tracking-tight">What best describes it?</h2>
          <p className="mt-1 text-sm text-muted-foreground">Pick as many as fit. Naming a feeling can make it easier to work with.</p>
          <div className="mt-4 space-y-4">
            {(mood <= 4 ? [...feelingGroups] : [...feelingGroups].reverse()).map((g) => (
              <div key={g.name} role="group" aria-label={g.name}>
                <p className="text-sm font-medium text-muted-foreground">{g.name}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {g.words.map((w) => (
                    <Chip key={w} selected={feelings.includes(w)} onClick={() => toggle(feelings, setFeelings, w)}>{w}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
            <Button className="flex-1" onClick={() => setStep(2)}>Next</Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="mt-3 font-display text-2xl tracking-tight">What is having the biggest impact?</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {contextTags.map((t) => (
              <Chip key={t} selected={tags.includes(t)} onClick={() => toggle(tags, setTags, t)}>{t}</Chip>
            ))}
          </div>
          <Label htmlFor="note" className="mt-5">Anything else? (optional)</Label>
          <Textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} className="min-h-20" />
          <div className="mt-6 flex gap-3">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button className="flex-1" onClick={save}>Save check-in</Button>
          </div>
        </div>
      )}
    </Card>
  );
}
