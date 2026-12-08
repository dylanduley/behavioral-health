import { ClipboardCheck, LifeBuoy } from "lucide-react";
import { PageHeader, Section } from "@/components/page-header";
import { exerciseIcon } from "@/components/exercise-icon";
import { List, ListRow } from "@/components/ui/list";
import { exercises } from "@/lib/exercises";

const groups = [
  { name: "Calm down", note: "For when everything feels like too much." },
  { name: "Think it through", note: "Look at a thought or worry more closely." },
  { name: "Do something", note: "Small actions that can lift your mood." },
] as const;

export default function ExercisesPage() {
  return (
    <div className="space-y-10">
      <PageHeader title="Exercises" description="Short CBT skills you can use any time." />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-8">
        {groups.map((g) => (
          <Section key={g.name} id={g.name.replace(/\s/g, "-")} title={g.name} description={g.note}>
            <List>
              {exercises.filter((e) => e.category === g.name).map((e) => (
                <ListRow
                  key={e.kind}
                  href={e.href}
                  icon={exerciseIcon[e.kind].icon}
                  tone={exerciseIcon[e.kind].tone}
                  title={e.title}
                  description={e.blurb}
                  meta={`${e.minutes} min`}
                />
              ))}
            </List>
          </Section>
        ))}
        <Section id="more-tools" title="Check-ups and safety" description="Tools your therapist may ask you to use.">
          <List>
            <ListRow href="/assessments" icon={ClipboardCheck} tone="sky" title="Check-ups" description="PHQ-9 and GAD-7 questionnaires your therapist may ask for." />
            <ListRow href="/safety-plan" icon={LifeBuoy} tone="rose" title="My safety plan" description="A plan for hard moments, written when you feel okay." />
          </List>
        </Section>
      </div>
    </div>
  );
}
