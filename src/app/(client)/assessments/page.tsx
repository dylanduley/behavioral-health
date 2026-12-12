"use client";

import { Activity, HeartPulse } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { List, ListRow } from "@/components/ui/list";
import { questionnaires } from "@/lib/assessments";
import { useStore, type AssessmentType } from "@/lib/store";
import { shortDate } from "@/lib/utils";

const look = { phq9: { icon: HeartPulse, tone: "rose" }, gad7: { icon: Activity, tone: "amber" } } as const;

export default function AssessmentsPage() {
  const { state } = useStore();
  const types: AssessmentType[] = ["phq9", "gad7"];

  return (
    <div className="max-w-2xl space-y-8">
      <PageHeader
        back={{ href: "/exercises", label: "Exercises" }}
        title="Check-ups"
        description="Short questionnaires your therapist may ask for every couple of weeks. Each takes about 2 minutes. They track how you are doing; they don't diagnose anything."
      />
      <List>
        {types.map((t) => {
          const q = questionnaires[t];
          const last = [...state.assessments].filter((a) => a.type === t).sort((a, b) => b.date.localeCompare(a.date))[0];
          return (
            <ListRow
              key={t}
              href={`/assessments/${t}`}
              icon={look[t].icon}
              tone={look[t].tone}
              title={<>{q.short} <span className="font-normal text-muted-foreground">({q.name})</span></>}
              description={last ? `Last taken ${shortDate(last.date)}: ${last.score} of ${q.max}` : "Not taken yet"}
            />
          );
        })}
      </List>
    </div>
  );
}
