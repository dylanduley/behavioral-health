"use client";

import { pageTitle } from "@/components/page-header";
import { useEffect, useState } from "react";
import { Check, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, Textarea } from "@/components/ui/field";
import { useStore, type SafetyPlan } from "@/lib/store";

const sections: { key: keyof SafetyPlan; title: string; help: string }[] = [
  { key: "warningSigns", title: "1. Warning signs", help: "Thoughts, feelings or situations that tell me a hard time may be starting." },
  { key: "copingOwn", title: "2. Things I can do on my own", help: "Activities that help me take my mind off things, like a walk, music or breathing." },
  { key: "placesPeople", title: "3. People and places that help me feel better", help: "Names or places that give me company or a change of scene." },
  { key: "askForHelp", title: "4. People I can ask for help", help: "Names and phone numbers of people I trust." },
  { key: "professionals", title: "5. Professionals and crisis lines", help: "My therapist, my doctor, and crisis lines. 988 is available any time." },
  { key: "saferEnvironment", title: "6. Making my space safer", help: "Steps I can take to put distance between me and anything I could use to hurt myself." },
];

export default function SafetyPlanPage() {
  const { state, ready, saveSafetyPlan } = useStore();
  const [plan, setPlan] = useState<SafetyPlan>(state.safetyPlan);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (ready) setPlan(state.safetyPlan);
  }, [ready, state.safetyPlan]);

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className={pageTitle}>My safety plan</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">
          A plan you write when you are feeling okay, for the moments when you are not. It follows the Safety Planning Intervention by Stanley and Brown. Working through it with your therapist is a good idea.
        </p>
        <p className="mt-3 text-sm">
          In immediate danger? <a className="font-medium text-primary hover:underline" href="tel:988">Call or text 988</a> or call 911.
        </p>
      </div>

      <Card className="space-y-6">
        {sections.map((s) => (
          <div key={s.key}>
            <Label htmlFor={s.key} className="text-base">{s.title}</Label>
            <p className="text-sm text-muted-foreground">{s.help}</p>
            <Textarea
              id={s.key}
              value={plan[s.key]}
              className="min-h-24"
              onChange={(e) => { setPlan({ ...plan, [s.key]: e.target.value }); setSaved(false); }}
            />
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3 print:hidden">
          <Button onClick={() => { saveSafetyPlan(plan); setSaved(true); }}>Save plan</Button>
          <Button variant="outline" onClick={() => window.print()}><Printer aria-hidden size={16} /> Print</Button>
          <p role="status" aria-live="polite" className="flex items-center gap-1.5 text-sm">{saved && <><Check aria-hidden size={16} className="text-primary" /> Saved on this device</>}</p>
        </div>
      </Card>
    </div>
  );
}
