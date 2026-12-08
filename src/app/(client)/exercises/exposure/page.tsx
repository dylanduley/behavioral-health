"use client";

import { sectionLabel, pageTitle, BackLink } from "@/components/page-header";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, Slider, TextInput } from "@/components/ui/field";
import { useStore } from "@/lib/store";
import { uid } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";

export default function ExposurePage() {
  const { state, setLadder, logCompletion } = useStore();
  const ladder = state.ladder;
  const [title, setTitle] = useState("");
  const [predicted, setPredicted] = useState(5);
  const [actual, setActual] = useState<Record<string, number>>({});

  const steps = [...ladder.steps].sort((a, b) => a.predicted - b.predicted);

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <BackLink href="/exercises" label="Exercises" className="mb-3" />
        <h1 className={pageTitle}>Fear ladder</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">
          Name something you have been avoiding, then break it into small steps from easiest to hardest. Go at your own pace, and stay on a step until it feels manageable.
        </p>
      </div>

      <Card>
        <Label htmlFor="fear">What are you working toward?</Label>
        <TextInput id="fear" value={ladder.fear} onChange={(e) => setLadder({ ...ladder, fear: e.target.value })} placeholder="For example: speaking up in meetings" />
      </Card>

      <Card>
        <Label htmlFor="step">Add a step</Label>
        <TextInput id="step" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A small, specific situation" />
        <Label htmlFor="pred" className="mt-5">How uncomfortable do you expect it to be? {predicted}/10</Label>
        <Slider id="pred" min={0} max={10} value={predicted} onChange={(e) => setPredicted(Number(e.target.value))} />
        <Button
          className="mt-4 w-full"
          disabled={!title.trim()}
          onClick={() => {
            setLadder({ ...ladder, steps: [...ladder.steps, { id: uid(), title: title.trim(), predicted, done: false }] });
            setTitle(""); setPredicted(5);
          }}
        >
          Add to ladder
        </Button>
      </Card>

      <section aria-labelledby="ladder">
        <h2 id="ladder" className={sectionLabel}>My ladder, easiest first</h2>
        {steps.length === 0 && <EmptyState className="mt-3" art="steps" title="Start with the easiest step">Add a few small situations. They will line up from least to most uncomfortable.</EmptyState>}
        <ol className="mt-3 space-y-3">
          {steps.map((st) => (
            <li key={st.id}>
              <Card className="p-4">
                <p className="font-medium">{st.title}</p>
                <p className="text-sm text-muted-foreground">Expected discomfort {st.predicted}/10</p>
                {st.done ? (
                  <p className="mt-2 flex items-center gap-1.5 text-sm" role="status">
                    <Check aria-hidden size={16} className="text-primary" />
                    Actual {st.actual}/10.{" "}
                    {(st.actual ?? 0) < st.predicted ? "Easier than you expected." : (st.actual ?? 0) === st.predicted ? "About what you expected." : "Harder than expected. That is okay, and worth sharing with your therapist."}
                  </p>
                ) : (
                  <div className="mt-3">
                    <Label htmlFor={`a-${st.id}`}>After trying it: how uncomfortable was it? {actual[st.id] ?? 5}/10</Label>
                    <Slider id={`a-${st.id}`} min={0} max={10} value={actual[st.id] ?? 5} onChange={(e) => setActual({ ...actual, [st.id]: Number(e.target.value) })} />
                    <Button
                      size="sm"
                      variant="soft"
                      onClick={() => {
                        setLadder({ ...ladder, steps: ladder.steps.map((x) => (x.id === st.id ? { ...x, done: true, actual: actual[st.id] ?? 5 } : x)) });
                        logCompletion("exposure");
                      }}
                    >
                      I tried it
                    </Button>
                  </div>
                )}
              </Card>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
