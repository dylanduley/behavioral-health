import { Anchor, Brain, CalendarCheck, CloudSun, Footprints, MessageSquareText, Moon, PenLine, Wind, type LucideIcon } from "lucide-react";
import { exerciseByKind, type ExerciseKind } from "@/lib/exercises";
import type { Assignment } from "@/lib/seed";
import type { Tone } from "@/components/ui/list";

/** One icon and colour per exercise, used everywhere an exercise is listed. */
export const exerciseIcon: Record<ExerciseKind, { icon: LucideIcon; tone: Tone }> = {
  "thought-record": { icon: Brain, tone: "violet" },
  "behavioral-activation": { icon: CalendarCheck, tone: "amber" },
  journal: { icon: PenLine, tone: "sky" },
  breathing: { icon: Wind, tone: "teal" },
  grounding: { icon: Anchor, tone: "green" },
  exposure: { icon: Footprints, tone: "rose" },
  worry: { icon: CloudSun, tone: "amber" },
  sleep: { icon: Moon, tone: "violet" },
};

/** Where an assignment opens, and how it looks in a list. */
export function assignmentLook(a: Assignment): { href: string; icon: LucideIcon; tone: Tone; detail: string } {
  if (a.kind === "custom") return { href: `/tasks/${a.id}`, icon: MessageSquareText, tone: "sky", detail: "Written by your therapist" };
  const ex = exerciseByKind[a.kind];
  return { href: ex.href, ...exerciseIcon[a.kind], detail: `${ex.minutes} min` };
}
