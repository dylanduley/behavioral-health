import { PageHeader } from "@/components/page-header";
import { Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/ui/list";
import { exerciseIcon } from "@/components/exercise-icon";
import { exercises } from "@/lib/exercises";

export default function LibraryPage() {
  return (
    <div className="space-y-10">
      <PageHeader title="Exercise library" description="CBT-based exercises clients can complete between sessions." />
      <ul className="grid gap-3 md:grid-cols-2">
        {exercises.map((e) => (
          <li key={e.kind}>
            <Card className="flex h-full flex-col">
              <div className="flex items-start gap-3.5">
                <IconTile icon={exerciseIcon[e.kind].icon} tone={exerciseIcon[e.kind].tone} />
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold leading-snug">{e.title}</h2>
                  <p className="text-sm text-muted-foreground">{e.category} · <Clock aria-hidden size={12} className="inline -mt-0.5" /> About {e.minutes} min</p>
                </div>
              </div>
              <p className="mt-4">{e.blurb}</p>
              <p className="mt-3 flex-1 border-t border-border pt-3 text-sm text-muted-foreground">{e.clinical}</p>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
