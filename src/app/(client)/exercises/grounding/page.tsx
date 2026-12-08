"use client";

import { pageTitle } from "@/components/page-header";
import { FlowActions, FlowFrame, FlowIntro } from "@/components/flow";
import Link from "next/link";
import { Anchor } from "lucide-react";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useStore } from "@/lib/store";

const senses = [
  { n: 5, sense: "see", prompt: "Look around. Name five things you can see." },
  { n: 4, sense: "feel", prompt: "Notice four things you can touch or feel, like your feet on the floor." },
  { n: 3, sense: "hear", prompt: "Listen for three sounds, near or far." },
  { n: 2, sense: "smell", prompt: "Find two things you can smell, or two smells you like." },
  { n: 1, sense: "taste", prompt: "Notice one thing you can taste, or take a sip of water." },
] as const;

export default function GroundingPage() {
  const { logCompletion } = useStore();
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div role="status" className="mx-auto max-w-xl space-y-8 pt-6">
        <FlowIntro icon={Anchor} title="You are here." description="Take one more slow breath. Notice if anything has shifted, even a little." />
        <Link href="/exercises" className={buttonVariants()}>Back to exercises</Link>
      </div>
    );
  }

  const s = senses[i];
  const last = i === senses.length - 1;

  return (
    <FlowFrame
      close={{ href: "/exercises", label: "Close grounding" }}
      step={i}
      total={senses.length}
      footer={
        <FlowActions>
          {i > 0 && <Button variant="outline" size="lg" onClick={() => setI(i - 1)}>Back</Button>}
          <Button
            size="lg"
            onClick={() => {
              if (last) {
                logCompletion("grounding");
                setDone(true);
              } else setI(i + 1);
            }}
          >
            {last ? "Finish" : "Done, next"}
          </Button>
        </FlowActions>
      }
    >
      <p className="text-sm font-medium text-muted-foreground">5-4-3-2-1 grounding</p>
      <h1 className={`${pageTitle} mt-1`}>Things you can {s.sense}</h1>
      <div className="mt-8 rounded-card bg-accent px-6 py-12 text-center">
        <p aria-hidden className="font-display text-8xl leading-none text-primary">{s.n}</p>
        <p className="mx-auto mt-5 max-w-xs text-lg">{s.prompt}</p>
      </div>
    </FlowFrame>
  );
}
