import type { ProgramEnrollment } from "./domain";
import type { ExerciseKind } from "./exercises";
import { addDays } from "./utils";

export interface ProgramWeek { title: string; focus: string; kinds: ExerciseKind[] }
export interface Program { id: string; name: string; blurb: string; weeks: ProgramWeek[] }

export const programs: Program[] = [
  {
    id: "anxiety-skills",
    name: "Anxiety skills",
    blurb: "Four weeks to understand anxiety, calm the body, work with worry and face avoided things.",
    weeks: [
      { title: "Understand anxiety", focus: "Notice when anxiety shows up and what it feels like in your body.", kinds: ["breathing", "journal"] },
      { title: "Calm the body", focus: "Practice slowing your breathing and grounding yourself.", kinds: ["grounding", "breathing"] },
      { title: "Work with worry", focus: "Sort your worries and challenge anxious thoughts.", kinds: ["worry", "thought-record"] },
      { title: "Face the avoided", focus: "Build a fear ladder and take a first small step.", kinds: ["exposure", "behavioral-activation"] },
    ],
  },
  {
    id: "mood-lift",
    name: "Mood lift",
    blurb: "Four weeks of small steps that add up: notice, act, challenge and rest.",
    weeks: [
      { title: "Notice your mood", focus: "Check in daily and write about what you notice.", kinds: ["journal"] },
      { title: "Do more of what helps", focus: "Plan small activities and compare how they actually go.", kinds: ["behavioral-activation"] },
      { title: "Challenge low thoughts", focus: "Use thought records on the thoughts that drag you down.", kinds: ["thought-record"] },
      { title: "Sleep and routine", focus: "Track your sleep and keep one small routine.", kinds: ["sleep", "behavioral-activation"] },
    ],
  },
  {
    id: "sleep-worry",
    name: "Sleep and worry",
    blurb: "Three weeks to understand your sleep and quiet a busy mind at night.",
    weeks: [
      { title: "Track your sleep", focus: "Log your nights and notice patterns.", kinds: ["sleep", "journal"] },
      { title: "Quiet the mind", focus: "Set worries down before bed and slow your breathing.", kinds: ["worry", "breathing"] },
      { title: "Wind down", focus: "Build a calming routine with grounding and a steady schedule.", kinds: ["grounding", "sleep"] },
    ],
  },
];

export const programById = (id: string): Program | undefined => programs.find((p) => p.id === id);

/** 1-based week number, capped at the program length. A start date in the future counts as week 1. */
export function currentWeek(startDate: string, today: string, totalWeeks: number): number {
  const ms = new Date(`${today}T12:00:00`).getTime() - new Date(`${startDate}T12:00:00`).getTime();
  const days = Math.max(0, Math.round(ms / 86_400_000));
  return Math.min(totalWeeks, Math.floor(days / 7) + 1);
}

export function isFinished(startDate: string, today: string, totalWeeks: number): boolean {
  const ms = new Date(`${today}T12:00:00`).getTime() - new Date(`${startDate}T12:00:00`).getTime();
  return Math.round(ms / 86_400_000) >= totalWeeks * 7;
}

export interface ProgramStatus {
  program: Program;
  week: number;
  total: number;
  title: string;
  focus: string;
  finished: boolean;
  /** done is null when completion is unknown (static demo clients). */
  items: { kind: ExerciseKind; done: boolean | null }[];
}

export function programStatus(
  enrollment: ProgramEnrollment | null,
  today: string,
  completions: { kind: ExerciseKind; date: string }[] | null,
): ProgramStatus | null {
  if (!enrollment) return null;
  const program = programById(enrollment.programId);
  if (!program) return null;
  const total = program.weeks.length;
  const week = currentWeek(enrollment.startDate, today, total);
  const w = program.weeks[week - 1];
  const from = addDays(enrollment.startDate, (week - 1) * 7);
  return {
    program,
    week,
    total,
    title: w.title,
    focus: w.focus,
    finished: isFinished(enrollment.startDate, today, total),
    items: w.kinds.map((kind) => ({ kind, done: completions ? completions.some((c) => c.kind === kind && c.date >= from) : null })),
  };
}
