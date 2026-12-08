"use client";

import { Section } from "@/components/page-header";
import Link from "next/link";
import { Check, Circle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { exerciseByKind } from "@/lib/exercises";
import { programStatus } from "@/lib/programs";
import { useStore } from "@/lib/store";
import { todayISO } from "@/lib/utils";

export function ProgramCard() {
  const { ready, state } = useStore();
  if (!ready || !state.program) return null;
  const st = programStatus(state.program, todayISO(), state.completions);
  if (!st) return null;

  return (
    <Section id="program" title="Your program">
      <Card>
        <p className="text-sm text-muted-foreground">{st.program.name} · Week {st.week} of {st.total}{st.finished ? " (finished)" : ""}</p>
        <p className="mt-1 text-lg font-semibold">{st.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{st.focus}</p>
        <div className="mt-3 flex gap-1" role="progressbar" aria-label="Program progress" aria-valuemin={0} aria-valuemax={st.total} aria-valuenow={st.finished ? st.total : st.week - 1}>
          {Array.from({ length: st.total }, (_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full ${i < st.week - 1 || st.finished ? "bg-primary" : i === st.week - 1 ? "bg-primary/50" : "bg-border"}`} />
          ))}
        </div>
        <ul className="mt-4 space-y-2">
          {st.items.map((it) => (
            <li key={it.kind}>
              <Link href={exerciseByKind[it.kind].href} className="flex items-center gap-2.5 text-sm hover:underline">
                {it.done ? <Check aria-hidden size={16} className="text-primary" /> : <Circle aria-hidden size={16} className="text-muted-foreground" />}
                <span>{exerciseByKind[it.kind].title}</span>
                <span className="sr-only">{it.done ? "done this week" : "not done yet this week"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </Section>
  );
}
