import type { CheckIn } from "./store";
import { addDays, average } from "./utils";

export type Direction = "up" | "down" | "steady";

export interface Trend {
  direction: Direction;
  delta: number;
  recent: number;
  previous: number;
}

/** Compare the last `window` values with the `window` before them. Zeros are treated as missing. */
export function computeTrend(series: number[], window = 7): Trend | null {
  const valid = (xs: number[]) => xs.filter((x) => x > 0);
  const recent = valid(series.slice(-window));
  const previous = valid(series.slice(-window * 2, -window));
  if (recent.length < 3 || previous.length < 3) return null;
  const r = average(recent);
  const p = average(previous);
  const delta = r - p;
  const direction: Direction = Math.abs(delta) < 0.3 ? "steady" : delta > 0 ? "up" : "down";
  return { direction, delta, recent: r, previous: p };
}

export function trendMessage(t: Trend | null): string {
  if (!t) return "Log a few more check-ins and your trend will show up here.";
  if (t.direction === "up") return "Your check-ins have been brighter this week. Notice what has been helping.";
  if (t.direction === "down")
    return "This week has felt heavier than last. That is useful information, and worth bringing to your next session.";
  return "Your mood has been steady over the last two weeks.";
}


/** One value per day for the last `days` days ending at `endISO`. 0 means no check-in. */
export function moodSeries(checkIns: CheckIn[], days: number, endISO: string): { date: string; value: number }[] {
  const byDate = new Map(checkIns.map((c) => [c.date, c.mood]));
  return Array.from({ length: days }, (_, i) => {
    const date = addDays(endISO, -(days - 1 - i));
    return { date, value: byDate.get(date) ?? 0 };
  });
}

export function trendMessageClinician(t: Trend | null): string {
  if (!t) return "Not enough check-ins yet to show a trend.";
  if (t.direction === "up") return "Mood is brighter than the previous week.";
  if (t.direction === "down") return "Mood is lower than the previous week. Consider raising it at the next session.";
  return "Mood has been steady over the last two weeks.";
}

export interface PrepInput {
  trend: Trend | null;
  checkedInDays: number;
  item9: boolean;
  phqDelta: number | null;
  gadDelta: number | null;
  openAssignments: number;
  newShared: number;
  agendaOpen: number;
}

/** Rule-based prompts for the clinician to consider. These are prompts, not recommendations or diagnoses. */
export function talkingPoints(i: PrepInput): string[] {
  const out: string[] = [];
  if (i.item9) out.push("PHQ-9 item 9 was endorsed. Review risk and the client's safety plan early in the session.");
  if (i.agendaOpen > 0) out.push(`The client added ${i.agendaOpen} ${i.agendaOpen === 1 ? "item" : "items"} to the agenda. Consider starting there.`);
  if (i.trend?.direction === "down") out.push("Mood is lower than the previous week. Ask what changed.");
  if (i.trend?.direction === "up") out.push("Mood is brighter than the previous week. Explore what has been helping.");
  if (i.checkedInDays <= 3) out.push("Few check-ins this week. Ask what makes the routine hard to keep.");
  if (i.phqDelta !== null && Math.abs(i.phqDelta) >= 3)
    out.push(`PHQ-9 ${i.phqDelta > 0 ? "rose" : "fell"} by ${Math.abs(i.phqDelta)} points since the last questionnaire.`);
  if (i.gadDelta !== null && Math.abs(i.gadDelta) >= 3)
    out.push(`GAD-7 ${i.gadDelta > 0 ? "rose" : "fell"} by ${Math.abs(i.gadDelta)} points since the last questionnaire.`);
  if (i.openAssignments > 0) out.push(`${i.openAssignments} assigned ${i.openAssignments === 1 ? "item is" : "items are"} still open. Check whether they felt doable.`);
  if (i.newShared > 0) out.push(`${i.newShared} newly shared ${i.newShared === 1 ? "entry" : "entries"} to review together.`);
  if (out.length === 0) out.push("No flags this week. Consider revisiting goals.");
  return out;
}
