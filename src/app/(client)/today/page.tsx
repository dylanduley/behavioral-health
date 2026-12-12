"use client";

import Link from "next/link";
import { Anchor, ArrowDownRight, ArrowUpRight, CalendarCheck2, CheckCircle2, Dumbbell, LifeBuoy, Minus, Phone, Smile, Sparkles, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";
import { MetricCard } from "@/components/metric-card";
import { eyebrow, pageTitle, Section } from "@/components/page-header";
import { IconTile, List, ListRow } from "@/components/ui/list";
import { assignmentLook } from "@/components/exercise-icon";
import { Sparkline } from "@/components/charts/sparkline";
import { computeTrend, moodSeries, trendMessage } from "@/lib/insights";
import { moodColor } from "@/lib/mood-color";
import { clients, moodLabels, type Mood } from "@/lib/seed";
import { streakOf, useStore } from "@/lib/store";
import { addDays, average, shortDate, todayISO } from "@/lib/utils";
import { AgendaCard } from "@/components/agenda-card";
import { ProgramCard } from "@/components/program-card";
import { MoodCheckIn } from "./mood-check-in";

export default function TodayPage() {
  const { ready, state } = useStore();
  const me = clients[0];
  const today = todayISO();
  const series = moodSeries(state.checkIns, 14, today);
  const values = series.map((s) => s.value);
  const trend = computeTrend(values);
  const streak = streakOf(state.checkIns);

  const weekAgo = addDays(today, -6);
  const weekCompletions = state.completions.filter((c) => c.date >= weekAgo);
  const weekMoods = values.slice(-7).filter((v) => v > 0);
  const checkedInDays = weekMoods.length;
  const latest = [...state.checkIns].sort((a, b) => b.date.localeCompare(a.date))[0];

  const topTag = (() => {
    const counts = new Map<string, number[]>();
    state.checkIns.slice(-14).forEach((c) => c.tags.forEach((t) => counts.set(t, [...(counts.get(t) ?? []), c.mood])));
    const ranked = [...counts.entries()].filter(([, m]) => m.length >= 2).sort((a, b) => average(b[1]) - average(a[1]));
    return ranked[0] ? { tag: ranked[0][0], avg: average(ranked[0][1]) } : null;
  })();

  const TrendIcon = trend?.direction === "up" ? ArrowUpRight : trend?.direction === "down" ? ArrowDownRight : Minus;
  const open = state.assignments.filter((a) => a.status !== "completed");

  return (
    <div className="space-y-8">
      <header className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <p className={eyebrow}>{ready ? shortDate(today) : "\u00a0"}</p>
          <h1 className={`${pageTitle} mt-1.5`}>Hi, {me.name.split(" ")[0]}</h1>
        </div>
        <Link href="/profile" className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-base font-semibold text-primary ring-1 ring-border md:hidden">
          {me.initials}<span className="sr-only">, profile and sharing</span>
        </Link>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-8">
          <div className="space-y-3">
            <MoodCheckIn />
            {ready && !state.prefs.onboarded && (
              <List>
                <ListRow href="/welcome" icon={Sparkles} tone="amber" title="Finish setting up" description="Choose what to share and set a reminder." />
              </List>
            )}
          </div>

          <Section id="from-therapist" title="From your therapist" description={open.length > 0 ? `${open.length} to do` : undefined}>
            {open.length === 0 ? (
              <List><ListRow icon={CheckCircle2} tone="green" title="You are all caught up." description="New assignments from your therapist show up here." /></List>
            ) : (
              <List>
                {open.map((a) => {
                  const look = assignmentLook(a);
                  return <ListRow key={a.id} href={look.href} icon={look.icon} tone={look.tone} title={a.title} description={`Due ${shortDate(a.due)} · ${look.detail}`} />;
                })}
              </List>
            )}
          </Section>

          <AgendaCard />
          <ProgramCard />
        </div>

        <div className="space-y-8">
          <Section id="pinned" title="This week" action={<Link href="/progress" className="hover:underline">Show all</Link>}>
            <div className="grid grid-cols-2 gap-3">
              <MetricCard
                href="/progress"
                title="Mood"
                icon={Smile}
                color={latest ? moodColor(latest.mood, 0.5, 0.14) : undefined}
                value={<span className="text-xl leading-tight">{latest ? moodLabels[latest.mood as Mood] : "No data yet"}</span>}
                aside={<Sparkline values={values} min={1} max={7} color={moodColor(latest?.mood ?? 4, 0.6, 0.14)} className="h-8 w-full" />}
              />
              <MetricCard
                href="/progress"
                title="Check-ins"
                icon={CalendarCheck2}
                value={checkedInDays}
                unit="of 7 days"
                caption={`${streak > 1 ? `${streak} days in a row. ` : ""}Missing a day is okay.`}
              />
              <MetricCard className="col-span-2" href="/exercises" title="Exercises" icon={Dumbbell} value={weekCompletions.length} unit="completed this week" />
            </div>
          </Section>

          <Section id="quick" title="Feeling overwhelmed?">
            <List>
              <ListRow href="/exercises/breathing" icon={Wind} tone="teal" title="Breathe" description="Slow your breathing in about three minutes." />
              <ListRow href="/exercises/grounding" icon={Anchor} tone="green" title="Ground" description="Come back to the present with your senses." />
              <ListRow href="/safety-plan" icon={LifeBuoy} tone="rose" title="Safety plan" description="Your plan for hard moments." />
              <ListRow href="tel:988" icon={Phone} tone="rose" title="Call or text 988" description="If you’re in crisis, you can talk to someone right now." />
            </List>
          </Section>

          <Section id="highlights" title="Highlights">
            <Card className="space-y-4">
              <div className="flex items-start gap-3.5">
                <IconTile icon={TrendIcon} tone="sky" size="sm" />
                <div>
                  <p className="font-medium">Trend: {trend ? { up: "Brighter", down: "Heavier", steady: "Steady" }[trend.direction] : "Not enough data"}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{trendMessage(trend)}</p>
                  <Link href="/progress" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">See your week in review</Link>
                </div>
              </div>
              {topTag && (
                <p className="border-t border-border pt-4 text-sm">
                  Days you tagged <strong>{topTag.tag}</strong> tended to feel better than your other days.
                </p>
              )}
            </Card>
          </Section>
        </div>
      </div>
    </div>
  );
}
