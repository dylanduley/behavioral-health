"use client";

import { sectionLabel, pageTitle, BackLink } from "@/components/page-header";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, Label, TextInput } from "@/components/ui/field";
import { useStore } from "@/lib/store";
import { todayISO } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/components/toast";

export default function WorryTimePage() {
  const { state, addWorry, logCompletion } = useStore();
  const { toast } = useToast();
  const [text, setText] = useState("");
  const [controllable, setControllable] = useState<boolean | null>(null);
  const [step, setStep] = useState("");
  const [finished, setFinished] = useState(false);

  const today = todayISO();
  const todays = state.worries.filter((w) => w.date === today);
  const canAdd = text.trim() && controllable !== null && (controllable === false || step.trim());

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <BackLink href="/exercises" label="Exercises" className="mb-3" />
        <h1 className={pageTitle}>Worry time</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">
          Write each worry down, then sort it. If you can act on it, choose one small next step. If you cannot, practice setting it down for now.
        </p>
      </div>

      <Card>
        <Label htmlFor="worry">What is on your mind?</Label>
        <TextInput id="worry" value={text} onChange={(e) => setText(e.target.value)} placeholder="One worry at a time" />
        <fieldset className="mt-5">
          <legend className="text-sm font-medium">Can you do something about it today?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            <Chip selected={controllable === true} onClick={() => setControllable(true)}>Yes, I can act</Chip>
            <Chip selected={controllable === false} onClick={() => setControllable(false)}>No, not today</Chip>
          </div>
        </fieldset>
        {controllable === true && (
          <div className="mt-4">
            <Label htmlFor="step">What is one small next step?</Label>
            <TextInput id="step" value={step} onChange={(e) => setStep(e.target.value)} placeholder="For example: send the email" />
          </div>
        )}
        {controllable === false && (
          <p className="mt-4 rounded-2xl bg-accent p-4 text-sm">
            It is okay to set this one down. You can come back to it during your next worry time, and you do not have to solve it now.
          </p>
        )}
        <Button
          className="mt-4 w-full"
          disabled={!canAdd}
          onClick={() => {
            addWorry({ text: text.trim(), controllable: controllable as boolean, nextStep: controllable ? step.trim() : undefined });
            setText(""); setStep(""); setControllable(null); toast("Worry added");
          }}
        >
          Add worry
        </Button>
      </Card>

      <section aria-labelledby="todays">
        <h2 id="todays" className={sectionLabel}>Today&apos;s worries</h2>
        {todays.length === 0 && <EmptyState className="mt-3" art="worry" title="Nothing on your mind yet">Write a worry above, then decide if it is one you can act on today.</EmptyState>}
        <ul className="mt-3 space-y-3">
          {todays.map((w) => (
            <li key={w.id}>
              <Card className="p-4">
                <p className="font-medium">{w.text}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {w.controllable ? `Next step: ${w.nextStep}` : "Set down for now"}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      {todays.length > 0 && !finished && (
        <Button className="w-full" variant="soft" onClick={() => { logCompletion("worry"); setFinished(true); }}>
          Finish worry time
        </Button>
      )}
      {finished && (
        <p role="status" className="flex items-center gap-2 text-sm">
          <Check aria-hidden size={16} className="text-primary" /> Nice work. That counts toward your week.
        </p>
      )}
    </div>
  );
}
