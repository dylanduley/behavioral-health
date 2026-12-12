"use client";

import Link from "next/link";
import { useState } from "react";
import { HeartHandshake, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FlowActions, FlowFrame } from "@/components/flow";
import { answerOptions, hasSelfHarmFlag, questionnaires, scoreOf } from "@/lib/assessments";
import { useStore, type AssessmentType } from "@/lib/store";
import { cn } from "@/lib/utils";

export function AssessmentFlow({ type }: { type: AssessmentType }) {
  const q = questionnaires[type];
  const { state, addAssessment } = useStore();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<number[]>(() => q.items.map(() => -1));
  const [finished, setFinished] = useState(false);

  if (finished) {
    const final = answers.map((a) => Math.max(0, a));
    const score = scoreOf(final);
    const flagged = hasSelfHarmFlag(type, final);
    const shared = state.sharing.assessments;
    return (
      <div className="mx-auto max-w-xl space-y-6 pt-4">
        {flagged && (
          <Card role="alert" className="space-y-3 border-primary bg-accent">
            <p className="flex items-center gap-2 font-semibold"><HeartHandshake aria-hidden size={20} /> Thank you for answering honestly</p>
            <p>
              You said you have had thoughts of being better off dead or of hurting yourself. You do not have to carry that alone,
              and reaching out is a good step.
            </p>
            <p>If you might act on these thoughts or you are in immediate danger, call or text 988, or call 911.</p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:988" className={buttonVariants()}><Phone aria-hidden size={16} /> Call or text 988</a>
              <Link href="/safety-plan" className={buttonVariants({ variant: "outline" })}>Open my safety plan</Link>
            </div>
            <p className="text-sm text-muted-foreground">
              {shared ? "Because you share questionnaire results, your therapist will see this answer." : "Your therapist will not see this unless you share it. Consider telling them."}
            </p>
          </Card>
        )}
        <Card role="status" className="space-y-3">
          <p className="text-sm text-muted-foreground">{q.name} complete</p>
          <h1 className="font-display text-3xl md:text-4xl">{score} out of {q.max}</h1>
          <p>This is in the <strong>{q.band(score).toLowerCase()}</strong> range. A questionnaire is only a snapshot and can&apos;t diagnose anything. Your therapist can help you make sense of it.</p>
          <p className="text-sm text-muted-foreground">{shared ? "Shared with your therapist." : "Only you can see this result."}</p>
          <Link href="/assessments" className="inline-block font-medium text-primary hover:underline">Back to check-ups</Link>
        </Card>
      </div>
    );
  }

  const answered = answers[i] >= 0;
  const last = i === q.items.length - 1;

  return (
    <FlowFrame
      close={{ href: "/assessments", label: "Close questionnaire" }}
      step={i}
      total={q.items.length}
      footer={
        <FlowActions>
          {i > 0 && <Button variant="outline" size="lg" onClick={() => setI(i - 1)}>Back</Button>}
          <Button
            size="lg"
            disabled={!answered}
            onClick={() => {
              if (!last) return setI(i + 1);
              const final = answers.map((a) => Math.max(0, a));
              addAssessment(type, final, scoreOf(final));
              setFinished(true);
            }}
          >
            {last ? "See my result" : "Next"}
          </Button>
        </FlowActions>
      }
    >
      <h1 className="text-sm font-medium text-muted-foreground">{q.name}</h1>
      {i === 0 && <p className="mt-1 text-sm text-muted-foreground">{q.intro}</p>}
      <fieldset className="mt-4">
        <legend className="font-display text-[1.75rem] leading-snug tracking-tight">{q.items[i]}</legend>
        <div className="mt-6 space-y-2.5">
          {answerOptions.map((o) => (
            <label
              key={o.value}
              className={cn(
                "flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border bg-surface px-4 py-3 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring",
                answers[i] === o.value ? "border-primary bg-accent font-medium" : "border-border hover:border-foreground/25",
              )}
            >
              <input
                type="radio"
                name={`q-${i}`}
                value={o.value}
                checked={answers[i] === o.value}
                onChange={() => setAnswers(answers.map((a, k) => (k === i ? o.value : a)))}
                className="size-4 accent-[var(--primary)]"
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
    </FlowFrame>
  );
}
