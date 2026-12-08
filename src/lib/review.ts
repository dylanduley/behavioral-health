import type { CheckIn, Completion, ThoughtRecord } from "./store";
import { addDays, average } from "./utils";

export interface WeeklyReview {
  checkedInDays: number;
  avgMood: number | null;
  prevAvgMood: number | null;
  delta: number | null;
  best: { date: string; mood: number } | null;
  hardest: { date: string; mood: number } | null;
  topTag: { tag: string; avg: number; n: number } | null;
  exercises: number;
  records: number;
  avgRelief: number | null;
}

interface Input { checkIns: CheckIn[]; completions: Completion[]; thoughtRecords: ThoughtRecord[] }

/** Last 7 days (including today) compared with the 7 days before. */
export function weeklyReview(input: Input, today: string): WeeklyReview {
  const start = addDays(today, -6);
  const prevStart = addDays(today, -13);
  const prevEnd = addDays(today, -7);
  const inWeek = (d: string) => d >= start && d <= today;

  const week = input.checkIns.filter((c) => inWeek(c.date));
  const prev = input.checkIns.filter((c) => c.date >= prevStart && c.date <= prevEnd);
  const avgMood = week.length ? average(week.map((c) => c.mood)) : null;
  const prevAvgMood = prev.length ? average(prev.map((c) => c.mood)) : null;

  const sorted = [...week].sort((a, b) => b.mood - a.mood || a.date.localeCompare(b.date));
  const best = sorted[0] ? { date: sorted[0].date, mood: sorted[0].mood } : null;
  const low = sorted[sorted.length - 1];
  const hardest = low && low.mood < (sorted[0]?.mood ?? 0) ? { date: low.date, mood: low.mood } : null;

  const tagMoods = new Map<string, number[]>();
  week.forEach((c) => c.tags.forEach((t) => tagMoods.set(t, [...(tagMoods.get(t) ?? []), c.mood])));
  const tags = [...tagMoods.entries()]
    .filter(([, m]) => m.length >= 2)
    .map(([tag, m]) => ({ tag, avg: average(m), n: m.length }))
    .sort((a, b) => b.avg - a.avg || a.tag.localeCompare(b.tag));

  const records = input.thoughtRecords.filter((r) => inWeek(r.date));

  return {
    checkedInDays: new Set(week.map((c) => c.date)).size,
    avgMood,
    prevAvgMood,
    delta: avgMood !== null && prevAvgMood !== null ? avgMood - prevAvgMood : null,
    best,
    hardest,
    topTag: tags[0] ?? null,
    exercises: input.completions.filter((c) => inWeek(c.date)).length,
    records: records.length,
    avgRelief: records.length ? average(records.map((r) => r.before - r.after)) : null,
  };
}
