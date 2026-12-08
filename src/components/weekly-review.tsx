"use client";

import { Card } from "@/components/ui/card";
import { longDate } from "@/lib/calendar";
import { weeklyReview } from "@/lib/review";
import { moodLabels, type Mood } from "@/lib/seed";
import { useStore } from "@/lib/store";
import { addDays, shortDate, todayISO } from "@/lib/utils";

export function WeeklyReview() {
  const { state, ready } = useStore();
  if (!ready) return <Card className="h-48" aria-busy="true" />;

  const today = todayISO();
  const r = weeklyReview(state, today);
  const moodWord = r.avgMood !== null ? moodLabels[Math.round(r.avgMood) as Mood] : "No check-ins";
  const change = r.delta === null ? null : r.delta >= 0.5 ? "up from last week" : r.delta <= -0.5 ? "down from last week" : "about the same as last week";

  const notice =
    r.checkedInDays <= 2
      ? "Not many check-ins this week, and that is okay. Even one now and then gives you something to look back on."
      : r.delta !== null && r.delta >= 0.5
        ? "Your mood is higher than last week. What was different?"
        : r.delta !== null && r.delta <= -0.5
          ? "This week felt heavier than last week. Be kind to yourself, and consider bringing it to your next session."
          : r.topTag
            ? `Days you tagged ${r.topTag.tag} felt better than your other days. Worth noticing.`
            : "A steady week. Steady is worth noticing too.";

  return (
    <Card aria-labelledby="review-title" role="region">
      <h2 id="review-title" className="text-lg font-semibold">Your week in review</h2>
      <p className="text-sm text-muted-foreground">{shortDate(addDays(today, -6))} to {shortDate(today)}</p>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-4">
        <div><dt className="text-sm text-muted-foreground">Check-ins</dt><dd className="text-xl font-semibold">{r.checkedInDays} of 7</dd></div>
        <div>
          <dt className="text-sm text-muted-foreground">Average mood</dt>
          <dd className="font-semibold">{moodWord}</dd>
          {change && <dd className="text-xs text-muted-foreground">{change}</dd>}
        </div>
        <div><dt className="text-sm text-muted-foreground">Exercises</dt><dd className="text-xl font-semibold">{r.exercises}</dd></div>
        <div>
          <dt className="text-sm text-muted-foreground">Thought records</dt>
          <dd className="text-xl font-semibold">{r.records}</dd>
          {r.avgRelief !== null && <dd className="text-xs text-muted-foreground">feeling dropped ~{Math.round(r.avgRelief)} points</dd>}
        </div>
      </dl>

      {(r.best || r.hardest) && (
        <p className="mt-4 text-sm">
          {r.best && <>Brightest day: <strong>{longDate(r.best.date)}</strong>. </>}
          {r.hardest && <>Hardest day: <strong>{longDate(r.hardest.date)}</strong>.</>}
        </p>
      )}

      <p className="mt-4 rounded-2xl bg-accent p-4 text-sm"><strong>To notice:</strong> {notice}</p>
    </Card>
  );
}
