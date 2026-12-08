"use client";

import { pageTitle, BackLink } from "@/components/page-header";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/field";
import { useStore } from "@/lib/store";

interface Phase { label: string; seconds: number; scale: number }

const patterns: Record<string, Phase[]> = {
  "Box 4-4-4-4": [
    { label: "Breathe in", seconds: 4, scale: 1 },
    { label: "Hold", seconds: 4, scale: 1 },
    { label: "Breathe out", seconds: 4, scale: 0.6 },
    { label: "Hold", seconds: 4, scale: 0.6 },
  ],
  "Relax 4-7-8": [
    { label: "Breathe in", seconds: 4, scale: 1 },
    { label: "Hold", seconds: 7, scale: 1 },
    { label: "Breathe out", seconds: 8, scale: 0.6 },
  ],
};

export default function BreathingPage() {
  const { logCompletion } = useStore();
  const [name, setName] = useState<string>("Box 4-4-4-4");
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [cycles, setCycles] = useState(0);
  const logged = useRef(false);

  const phases = patterns[name];
  const phase = phases[phaseIdx];

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      const nextIdx = (phaseIdx + 1) % phases.length;
      if (nextIdx === 0) setCycles((c) => c + 1);
      setPhaseIdx(nextIdx);
    }, phase.seconds * 1000);
    return () => clearTimeout(t);
  }, [running, phaseIdx, phase.seconds, phases.length]);

  useEffect(() => {
    if (cycles >= 3 && !logged.current) {
      logged.current = true;
      logCompletion("breathing");
    }
  }, [cycles, logCompletion]);

  const stop = () => {
    setRunning(false);
    setPhaseIdx(0);
  };

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <BackLink href="/exercises" label="Exercises" className="mb-3" />
        <h1 className={pageTitle}>Paced breathing</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">Follow the circle. Let your shoulders drop.</p>
      </div>

      <div role="group" aria-label="Breathing pattern" className="flex flex-wrap gap-2">
        {Object.keys(patterns).map((p) => (
          <Chip key={p} selected={name === p} disabled={running} onClick={() => { setName(p); setPhaseIdx(0); setCycles(0); }}>
            {p}
          </Chip>
        ))}
      </div>

      <Card className="py-10 text-center">
        <div className="mx-auto flex size-56 items-center justify-center">
          <div
            aria-hidden
            className="size-56 rounded-full bg-accent"
            style={{
              transform: `scale(${running ? phase.scale : 0.6})`,
              transition: `transform ${running ? phase.seconds : 0.6}s ease-in-out`,
              boxShadow: "inset 0 0 0 10px color-mix(in oklab, var(--primary) 35%, transparent)",
            }}
          />
        </div>
        <p className="mt-6 text-2xl font-semibold" role="status" aria-live="polite">
          {running ? phase.label : "Ready when you are"}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {cycles > 0 ? `${cycles} ${cycles === 1 ? "cycle" : "cycles"} complete` : "Try three cycles"}
        </p>
      </Card>

      <Button size="lg" className="w-full sm:w-auto sm:min-w-48" onClick={() => (running ? stop() : setRunning(true))}>
        {running ? "Stop" : "Start"}
      </Button>
    </div>
  );
}
