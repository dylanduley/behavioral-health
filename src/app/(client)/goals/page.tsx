"use client";

import { sectionLabel, pageTitle } from "@/components/page-header";
import { useState } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label, TextInput } from "@/components/ui/field";
import { goalProgress } from "@/lib/goals";
import { useStore } from "@/lib/store";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/components/toast";

export default function GoalsPage() {
  const { state, addGoal, toggleGoalStep, addGoalStep, setGoalAchieved, removeGoal } = useStore();
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [why, setWhy] = useState("");
  const [first, setFirst] = useState("");
  const [newStep, setNewStep] = useState<Record<string, string>>({});

  return (
    <div className="space-y-8">
      <div>
        <h1 className={pageTitle}>Goals</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">Small steps toward what matters to you. You and your therapist can both add goals, and you both see them here.</p>
      </div>

      <div className="space-y-8 lg:grid lg:grid-cols-5 lg:items-start lg:gap-10 lg:space-y-0">
        <section aria-labelledby="mine" className="space-y-4 lg:col-span-3">
          <h2 id="mine" className={sectionLabel}>My goals</h2>
          {state.goals.length === 0 && <EmptyState art="goals" title="What would you like to work toward?">Pick something small and add a first step. Your therapist can add goals here too.</EmptyState>}
          {state.goals.map((g) => {
            const p = goalProgress(g);
            return (
              <Card key={g.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{g.title}</h3>
                    <p className="text-xs text-muted-foreground">Added by {g.createdBy === "therapist" ? "your therapist" : "you"}</p>
                    {g.why && <p className="mt-1 text-sm text-muted-foreground">Why it matters: {g.why}</p>}
                  </div>
                  <Button variant="ghost" size="sm" aria-label={`Remove goal ${g.title}`} onClick={() => removeGoal(g.id)}><Trash2 aria-hidden size={16} /></Button>
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-border" role="progressbar" aria-label={`${g.title} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.pct}>
                  <div className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out" style={{ width: `${p.pct}%` }} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{p.done} of {p.total} steps</p>
                <ul className="mt-3 space-y-1">
                  {g.steps.map((s) => (
                    <li key={s.id}>
                      <label className="flex min-h-10 cursor-pointer items-center gap-3 text-sm">
                        <input type="checkbox" className="size-5 accent-[var(--primary)]" checked={s.done} onChange={() => toggleGoalStep(g.id, s.id)} />
                        <span className={s.done ? "text-muted-foreground line-through" : ""}>{s.text}</span>
                      </label>
                    </li>
                  ))}
                </ul>
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(e) => { e.preventDefault(); const t = (newStep[g.id] ?? "").trim(); if (!t) { toast("Type a step first. There is nothing to add yet."); return; } addGoalStep(g.id, t); setNewStep({ ...newStep, [g.id]: "" }); }}
                >
                  <TextInput aria-label={`Add a step to ${g.title}`} className="mt-0 h-10" placeholder="Add a step" value={newStep[g.id] ?? ""} onChange={(e) => setNewStep({ ...newStep, [g.id]: e.target.value })} />
                  <Button type="submit" variant="soft" size="sm" aria-label="Add step"><Plus aria-hidden size={16} /></Button>
                </form>
                <Button className="mt-4" size="sm" variant={g.achieved ? "soft" : "outline"} onClick={() => { setGoalAchieved(g.id, !g.achieved); if (!g.achieved) toast("Goal reached. Well done"); }}>
                  {g.achieved ? <><Check aria-hidden size={16} /> Reached. Undo</> : "Mark as reached"}
                </Button>
              </Card>
            );
          })}
        </section>

        <section aria-labelledby="new" className="lg:col-span-2">
          <h2 id="new" className={sectionLabel}>Add a goal</h2>
          <Card className="mt-3">
            <Label htmlFor="gt">What do you want to work toward?</Label>
            <TextInput id="gt" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Label htmlFor="gw" className="mt-4">Why does it matter? (optional)</Label>
            <TextInput id="gw" value={why} onChange={(e) => setWhy(e.target.value)} />
            <Label htmlFor="gs" className="mt-4">A first small step</Label>
            <TextInput id="gs" value={first} onChange={(e) => setFirst(e.target.value)} />
            <Button
              className="mt-4 w-full"
              disabled={!title.trim()}
              onClick={() => { addGoal({ title: title.trim(), why: why.trim() || undefined, createdBy: "client", steps: [first.trim()] }); setTitle(""); setWhy(""); setFirst(""); toast("Goal added"); }}
            >
              Add goal
            </Button>
          </Card>
        </section>
      </div>
    </div>
  );
}
