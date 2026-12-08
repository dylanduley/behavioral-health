"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, History } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { FlowActions, FlowFrame, FlowIntro } from "@/components/flow";
import { pageTitle } from "@/components/page-header";
import { Chip, Label, Slider, Textarea } from "@/components/ui/field";
import { distortionById, distortions } from "@/lib/distortions";
import { feelingWords } from "@/lib/exercises";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const steps = ["Situation", "Thought and feeling", "Thinking traps", "Evidence for", "Evidence against", "Balanced view", "Re-rate"] as const;

export default function ThoughtRecordPage() {
  const { state, addThoughtRecord } = useStore();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [situation, setSituation] = useState("");
  const [thought, setThought] = useState("");
  const [emotion, setEmotion] = useState("Anxious");
  const [before, setBefore] = useState(70);
  const [traps, setTraps] = useState<string[]>([]);
  const [evidenceFor, setEvidenceFor] = useState("");
  const [evidenceAgainst, setEvidenceAgainst] = useState("");
  const [balanced, setBalanced] = useState("");
  const [after, setAfter] = useState(50);

  // Step 2 (thinking traps) is optional, as is the final re-rate.
  const valid = [situation, thought, "ok", evidenceFor, evidenceAgainst, balanced, "ok"].map((v) => v.trim().length > 0)[step];
  const toggleTrap = (id: string) => setTraps(traps.includes(id) ? traps.filter((t) => t !== id) : [...traps, id]);

  if (done) {
    const diff = before - after;
    return (
      <div role="status" className="mx-auto max-w-xl space-y-8 pt-6">
        <FlowIntro
          icon={Check}
          title="Thought record saved"
          description={
            <>
              Your feeling of <strong className="text-foreground">{emotion.toLowerCase()}</strong> went from {before}% to {after}%.{" "}
              {diff > 0 ? "Looking at it from another angle seems to have helped." : "It is okay if the number did not move. Bring it to your next session."}
            </>
          }
        />
        <div className="flex flex-wrap gap-3">
          <Link href="/exercises/thought-record/history" className={buttonVariants({ variant: "outline" })}>See past records</Link>
          <Link href="/exercises" className={buttonVariants()}>Back to exercises</Link>
        </div>
      </div>
    );
  }

  const next = () => {
    if (step < steps.length - 1) return setStep(step + 1);
    addThoughtRecord({ situation, thought, emotion, before, evidenceFor, evidenceAgainst, balanced, after, distortions: traps });
    setDone(true);
  };

  const questions = traps.flatMap((id) => distortionById[id]?.ask.slice(0, 1) ?? []).slice(0, 3);

  return (
    <FlowFrame
      close={{ href: "/exercises", label: "Close thought record" }}
      step={step}
      total={steps.length}
      footer={
        <FlowActions>
          {step > 0 && <Button variant="outline" size="lg" onClick={() => setStep(step - 1)}>Back</Button>}
          <Button size="lg" disabled={!valid} onClick={next}>
            {step === steps.length - 1 ? "Save" : step === 2 && traps.length === 0 ? "Skip" : "Next"}
          </Button>
        </FlowActions>
      }
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">Thought record</p>
        {state.thoughtRecords.length > 0 && (
          <Link href="/exercises/thought-record/history" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            <History aria-hidden size={14} /> Past records
          </Link>
        )}
      </div>
      <h1 className={`${pageTitle} mt-1`}>{steps[step]}</h1>

      <div className="mt-6 [&_label:first-child]:text-[1.0625rem] [&_label:first-child]:font-normal [&_label:first-child]:text-muted-foreground">
        {step === 0 && (
          <>
            <Label htmlFor="situation">What happened? Where were you, and who was there?</Label>
            <Textarea id="situation" value={situation} onChange={(e) => setSituation(e.target.value)} placeholder="Stick to facts a camera would record." />
          </>
        )}
        {step === 1 && (
          <>
            <Label htmlFor="thought">What went through your mind?</Label>
            <Textarea id="thought" value={thought} onChange={(e) => setThought(e.target.value)} className="min-h-20" />
            <p className="mt-5 text-sm font-medium">What did you feel?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {feelingWords.slice(0, 8).map((w) => (
                <Chip key={w} selected={emotion === w} onClick={() => setEmotion(w)}>{w}</Chip>
              ))}
            </div>
            <Label htmlFor="before" className="mt-5">How strong is it? {before}%</Label>
            <Slider id="before" min={0} max={100} step={5} value={before} onChange={(e) => setBefore(Number(e.target.value))} />
          </>
        )}
        {step === 2 && (
          <fieldset>
            <legend className="text-[1.0625rem] text-muted-foreground">Does your thought fit any of these thinking traps?</legend>
            <p className="mt-1 text-sm text-muted-foreground">Everyone falls into these. Pick any that seem to fit, or skip this step. They are common patterns, not a diagnosis.</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {distortions.map((d) => {
                const on = traps.includes(d.id);
                return (
                  <li key={d.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleTrap(d.id)}
                      className={cn(
                        "h-full w-full rounded-2xl border p-3 text-left transition-colors",
                        on ? "border-primary bg-accent" : "border-border bg-surface hover:bg-muted",
                      )}
                    >
                      <span className="block font-medium">{d.name}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{d.plain}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        )}
        {step === 3 && (
          <>
            <Label htmlFor="for">What facts support this thought?</Label>
            <Textarea id="for" value={evidenceFor} onChange={(e) => setEvidenceFor(e.target.value)} />
          </>
        )}
        {step === 4 && (
          <>
            <Label htmlFor="against">What facts do not fit this thought? What would you tell a friend?</Label>
            {questions.length > 0 && (
              <div className="mt-3 rounded-2xl bg-accent p-4 text-sm">
                <p className="font-medium">Questions to try</p>
                <ul className="mt-1 list-disc space-y-1 pl-5">{questions.map((q) => <li key={q}>{q}</li>)}</ul>
              </div>
            )}
            <Textarea id="against" value={evidenceAgainst} onChange={(e) => setEvidenceAgainst(e.target.value)} />
          </>
        )}
        {step === 5 && (
          <>
            <Label htmlFor="balanced">Putting it together, what is a more balanced way to see this?</Label>
            <Textarea id="balanced" value={balanced} onChange={(e) => setBalanced(e.target.value)} />
          </>
        )}
        {step === 6 && (
          <>
            <Label htmlFor="after">How strong is the feeling of {emotion.toLowerCase()} now? {after}%</Label>
            <Slider id="after" min={0} max={100} step={5} value={after} onChange={(e) => setAfter(Number(e.target.value))} />
            <p className="mt-2 text-sm text-muted-foreground">It was {before}% when you started.</p>
          </>
        )}
      </div>
    </FlowFrame>
  );
}
