"use client";

import { pageTitle } from "@/components/page-header";
import Link from "next/link";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { MoodCalendar } from "@/components/mood-calendar";
import { WeeklyReview } from "@/components/weekly-review";
import { TrendChart } from "@/components/charts/trend-chart";
import { exerciseByKind, type ExerciseKind } from "@/lib/exercises";
import { computeTrend, moodSeries, trendMessage } from "@/lib/insights";
import { moodLabels, type Mood } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { addDays, average, shortDate, todayISO } from "@/lib/utils";

export default function ProgressPage() {
  const { state, ready } = useStore();
  const [range, setRange] = useState<7 | 14>(14);
  const today = todayISO();
  const series = moodSeries(state.checkIns, range, today);
  const values = series.map((s) => s.value);
  const logged = values.filter((v) => v > 0);
  const avg = average(logged);
  const trend = computeTrend(moodSeries(state.checkIns, 14, today).map((s) => s.value));

  const since = addDays(today, -(range - 1));
  const completions = state.completions.filter((c) => c.date >= since);
  const byKind = completions.reduce<Record<string, number>>((acc, c) => ({ ...acc, [c.kind]: (acc[c.kind] ?? 0) + 1 }), {});

  const tagStats = (() => {
    const map = new Map<string, number[]>();
    state.checkIns.filter((c) => c.date >= since).forEach((c) => c.tags.forEach((t) => map.set(t, [...(map.get(t) ?? []), c.mood])));
    return [...map.entries()].map(([tag, m]) => ({ tag, avg: average(m), n: m.length })).sort((a, b) => b.avg - a.avg);
  })();

  const records = state.thoughtRecords;
  const relief = records.length ? average(records.map((r) => r.before - r.after)) : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className={pageTitle}>Progress</h1>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">How your weeks have been going. Look for patterns, not perfect scores.</p>
      </div>

      <WeeklyReview />

      <div role="group" aria-label="Time range" className="flex gap-2">
        <Chip selected={range === 7} onClick={() => setRange(7)}>7 days</Chip>
        <Chip selected={range === 14} onClick={() => setRange(14)}>14 days</Chip>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
      <Card className="lg:col-span-2">
        <h2 className="text-lg font-semibold">Mood</h2>
        <p className="text-sm text-muted-foreground">
          {logged.length ? `Average: ${moodLabels[Math.round(avg) as Mood]} · ${logged.length} check-ins` : "No check-ins in this range yet."}
        </p>
        <div className="mt-3 max-w-3xl">
          {ready ? (
            <TrendChart
              data={series.map((s) => ({ label: shortDate(s.date), value: s.value }))}
              min={1}
              max={7}
              ticks={[1, 4, 7]}
              moodColors
              ariaLabel={`Mood over the last ${range} days. ${logged.length ? `Average ${moodLabels[Math.round(avg) as Mood]}.` : "No data."}`}
            />
          ) : (
            <Skeleton className="h-56" />
          )}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{ready ? trendMessage(trend) : ""}</p>
      </Card>

      <div className="lg:col-span-2"><MoodCalendar /></div>

      <Card>
        <h2 className="text-lg font-semibold">What goes with better days</h2>
        {tagStats.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">Add context tags to your check-ins to see patterns.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {tagStats.map((t) => (
              <li key={t.tag} className="flex items-center justify-between text-sm">
                <span>{t.tag} <span className="text-muted-foreground">({t.n})</span></span>
                <span className="font-medium">{moodLabels[Math.round(t.avg) as Mood]}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Exercises</h2>
        <p className="text-sm text-muted-foreground">{completions.length} completed in this range</p>
        <ul className="mt-3 space-y-2">
          {Object.entries(byKind).map(([kind, n]) => (
            <li key={kind} className="flex justify-between text-sm">
              <span>{exerciseByKind[kind as ExerciseKind].title}</span>
              <span className="font-medium">{n}</span>
            </li>
          ))}
        </ul>
        {relief !== null && (
          <p className="mt-4 border-t border-border pt-4 text-sm">
            Across {records.length} thought {records.length === 1 ? "record" : "records"}, the feeling dropped by about {Math.round(relief)} points on average.{" "}
            <Link href="/exercises/thought-record/history" className="font-medium text-primary hover:underline">See past records</Link>
          </p>
        )}
      </Card>
      </div>
    </div>
  );
}
