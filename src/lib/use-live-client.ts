"use client";

import { useMemo } from "react";
import { computeTrend, moodSeries, type Trend } from "@/lib/insights";
import { outcomeFor, type Outcome } from "@/lib/outcomes";
import { DEMO_TODAY, type Assignment, type Client, type Point, type SharedEntry } from "@/lib/seed";
import { distortionNames } from "@/lib/distortions";
import { useStore, type State } from "@/lib/store";
import { addDays, shortDate, todayISO } from "@/lib/utils";
import type { Goal, ProgramEnrollment, SessionNote } from "@/lib/domain";
import { hoursSlept } from "@/lib/sleep";

export interface LiveAgendaItem { id: string; text: string; covered: boolean; live: boolean }

export interface LiveClient {
  live: boolean;
  moodData: Point[];
  moodShared: boolean;
  trend: Trend | null;
  checkedInDays: number;
  assignments: Assignment[];
  exercisesThisWeek: number;
  shared: (SharedEntry & { isNew: boolean })[];
  phqHistory: Point[];
  gadHistory: Point[];
  phq: number;
  gad: number;
  phqDelta: number | null;
  gadDelta: number | null;
  phqOutcome: Outcome;
  gadOutcome: Outcome;
  item9: boolean;
  assessmentsPaused: boolean;
  agenda: LiveAgendaItem[];
  goals: Goal[];
  program: ProgramEnrollment | null;
  sessionNotes: SessionNote[];
  /** Average hours over the last 7 logged nights, or null when none are shared or logged. */
  sleepAvg: number | null;
  /** Days since the last exercise or check-in, or null when unknown. */
  quietDays: number | null;
}

const daysBetween = (from: string, to: string) =>
  Math.max(0, Math.round((new Date(`${to}T12:00:00`).getTime() - new Date(`${from}T12:00:00`).getTime()) / 86_400_000));

const delta = (h: Point[]) => (h.length >= 2 ? h[h.length - 1].value - h[h.length - 2].value : null);

/** What a clinician may see about a client. Alex (c1) reads live browser data and honors sharing choices; others use seed data. */
export function deriveLiveClient(client: Client, state: State, ready: boolean): LiveClient {
  const live = client.id === "c1" && ready;
  const os = state.clinic;
  const other = state.others[client.id];

  if (!live) {
    const moodData = client.mood14.map((value, i) => ({ label: shortDate(addDays(DEMO_TODAY, -(13 - i))), value }));
    return {
      live: false,
      moodData,
      moodShared: true,
      trend: computeTrend(client.mood14),
      checkedInDays: client.mood14.slice(-7).filter((v) => v > 0).length,
      assignments: other?.assignments ?? client.assignments,
      exercisesThisWeek: (other?.assignments ?? client.assignments).filter((a) => a.status === "completed").length,
      shared: client.shared.map((s) => ({ ...s, isNew: false })),
      phqHistory: client.phqHistory,
      gadHistory: client.gadHistory,
      phq: client.phq9,
      gad: client.gad7,
      phqDelta: delta(client.phqHistory),
      gadDelta: delta(client.gadHistory),
      phqOutcome: outcomeFor("phq9", client.phqHistory.map((p) => p.value), os),
      gadOutcome: outcomeFor("gad7", client.gadHistory.map((p) => p.value), os),
      item9: false,
      assessmentsPaused: false,
      agenda: client.agenda.map((text, i) => ({ id: `${client.id}-${i}`, text, covered: false, live: false })),
      goals: other?.goals ?? [],
      program: other?.program ?? null,
      sessionNotes: [...(state.sessionNotes[client.id] ?? [])].sort((a, b) => b.date.localeCompare(a.date)),
      sleepAvg: client.extras?.sleepAvg ?? null,
      quietDays: client.extras?.quietDays ?? null,
    };
  }

  const today = todayISO();
  const series = moodSeries(state.checkIns, 14, today);
  const values = series.map((s) => s.value);

  const liveRecords: SharedEntry[] = state.thoughtRecords
    .filter((r) => r.shared && state.sharing.thoughtRecords)
    .map((r) => {
      const traps = distortionNames(r.distortions);
      return {
        id: r.id,
        date: r.date,
        kind: "Thought record" as const,
        title: `${r.emotion}: ${r.situation.slice(0, 48)}${r.situation.length > 48 ? "…" : ""}`,
        excerpt: `Thought: “${r.thought}” ${traps.length ? `Thinking traps: ${traps.join(", ")}. ` : ""}Balanced view: “${r.balanced}” Intensity ${r.before}% → ${r.after}%.`,
      };
    });
  const liveJournal: SharedEntry[] = state.journal
    .filter((j) => j.shared)
    .map((j) => ({ id: j.id, date: j.date, kind: "Journal" as const, title: j.prompt, excerpt: j.body }));
  const liveIds = new Set([...liveRecords, ...liveJournal].map((e) => e.id));
  const shared = [...liveRecords, ...liveJournal, ...client.shared]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((e) => ({ ...e, isNew: liveIds.has(e.id) }));

  const shareScores = state.sharing.assessments;
  const results = (type: "phq9" | "gad7") => (shareScores ? state.assessments.filter((a) => a.type === type) : []);
  const phqLive = results("phq9");
  const gadLive = results("gad7");
  const phqHistory = [...client.phqHistory, ...phqLive.map((a) => ({ label: shortDate(a.date), value: a.score }))];
  const gadHistory = [...client.gadHistory, ...gadLive.map((a) => ({ label: shortDate(a.date), value: a.score }))];
  const latestPhq = phqLive[phqLive.length - 1];
  const weekAgo = addDays(today, -6);

  const recentSleep = state.sleepLogs.slice(-7).map((l) => hoursSlept(l.bedtime, l.wake));
  const activeDates = [...state.checkIns.map((c) => c.date), ...state.completions.map((c) => c.date)].sort();
  const lastActive = activeDates[activeDates.length - 1];

  return {
    live: true,
    moodData: series.map((s) => ({ label: shortDate(s.date), value: s.value })),
    moodShared: state.sharing.mood,
    trend: computeTrend(values),
    checkedInDays: values.slice(-7).filter((v) => v > 0).length,
    assignments: state.assignments,
    exercisesThisWeek: state.completions.filter((c) => c.date >= weekAgo).length,
    shared,
    phqHistory,
    gadHistory,
    phq: phqHistory[phqHistory.length - 1].value,
    gad: gadHistory[gadHistory.length - 1].value,
    phqDelta: delta(phqHistory),
    gadDelta: delta(gadHistory),
    phqOutcome: outcomeFor("phq9", phqHistory.map((p) => p.value), os),
    gadOutcome: outcomeFor("gad7", gadHistory.map((p) => p.value), os),
    item9: !!latestPhq && (latestPhq.answers[8] ?? 0) > 0,
    assessmentsPaused: !shareScores && state.assessments.length > 0,
    agenda: state.agenda.map((a) => ({ ...a, live: true })),
    goals: state.goals,
    program: state.program,
    sessionNotes: [...(state.sessionNotes[client.id] ?? [])].sort((a, b) => b.date.localeCompare(a.date)),
    sleepAvg: recentSleep.length ? recentSleep.reduce((a, b) => a + b, 0) / recentSleep.length : null,
    quietDays: lastActive ? daysBetween(lastActive, today) : null,
  };
}

export function useLiveClient(client: Client): LiveClient {
  const { state, ready } = useStore();
  return useMemo(() => deriveLiveClient(client, state, ready), [client, state, ready]);
}

export function useLiveClients(list: Client[]): { client: Client; data: LiveClient }[] {
  const { state, ready } = useStore();
  return useMemo(() => list.map((client) => ({ client, data: deriveLiveClient(client, state, ready) })), [list, state, ready]);
}
