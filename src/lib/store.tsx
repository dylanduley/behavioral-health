"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { clients, starterMoods, type Assignment } from "@/lib/seed";
import type { ExerciseKind } from "@/lib/exercises";
import { addDays, todayISO, uid } from "@/lib/utils";
import type { Goal, ProgramEnrollment, SessionNote } from "@/lib/domain";
import { DEFAULT_OUTCOME_SETTINGS, type OutcomeSettings } from "@/lib/outcomes";

export interface CheckIn { date: string; mood: number; feelings: string[]; tags: string[]; note?: string }
export interface JournalEntry { id: string; date: string; prompt: string; body: string; shared: boolean }
export interface ThoughtRecord {
  id: string; date: string; situation: string; thought: string; emotion: string;
  before: number; evidenceFor: string; evidenceAgainst: string; balanced: string; after: number; shared: boolean;
  /** Ids from lib/distortions. Optional so older saved records still load. */
  distortions?: string[];
}
export interface Activity { id: string; date: string; title: string; predicted: number; done: boolean; actual?: number }
export interface Completion { id: string; date: string; kind: ExerciseKind }
export type AssessmentType = "phq9" | "gad7";
export interface AssessmentResult { id: string; date: string; type: AssessmentType; answers: number[]; score: number }
export interface SafetyPlan {
  warningSigns: string; copingOwn: string; placesPeople: string;
  askForHelp: string; professionals: string; saferEnvironment: string;
}
export interface Message { id: string; from: "client" | "therapist"; at: string; body: string }
export interface AgendaItem { id: string; text: string; covered: boolean }
export interface Prefs { onboarded: boolean; reminders: boolean; reminderTime: string }
export interface SleepLog { id: string; date: string; bedtime: string; wake: string; quality: number; note?: string }
export interface Worry { id: string; date: string; text: string; controllable: boolean; nextStep?: string }
export interface LadderStep { id: string; title: string; predicted: number; actual?: number; done: boolean }
export interface Ladder { fear: string; steps: LadderStep[] }
export interface ConsentEvent { id: string; at: string; key: keyof Sharing; value: boolean }
export interface Invite { id: string; name: string; email: string; sentOn: string }
export interface ClinicSettings extends OutcomeSettings { lowEngagementDays: number }
/** Simulated state for clients other than the live persona, so the therapist can act on any client. */
export interface OtherClient { goals: Goal[]; program: ProgramEnrollment | null; assignments: Assignment[]; messages: Message[] }
export interface Sharing { mood: boolean; journal: boolean; thoughtRecords: boolean; assessments: boolean }

export interface State {
  checkIns: CheckIn[];
  journal: JournalEntry[];
  thoughtRecords: ThoughtRecord[];
  activities: Activity[];
  completions: Completion[];
  assignments: Assignment[];
  assessments: AssessmentResult[];
  safetyPlan: SafetyPlan;
  messages: Message[];
  agenda: AgendaItem[];
  prefs: Prefs;
  sharing: Sharing;
  goals: Goal[];
  program: ProgramEnrollment | null;
  sleepLogs: SleepLog[];
  worries: Worry[];
  ladder: Ladder;
  consentLog: ConsentEvent[];
  /** Therapist-owned data, keyed by client id. */
  sessionNotes: Record<string, SessionNote[]>;
  invites: Invite[];
  clinic: ClinicSettings;
  others: Record<string, OtherClient>;
}

const KEY = "steady-demo-v8";

const emptyPlan: SafetyPlan = {
  warningSigns: "", copingOwn: "", placesPeople: "", askForHelp: "",
  professionals: "988 Suicide and Crisis Lifeline: call or text 988", saferEnvironment: "",
};

const defaultSharing: Sharing = { mood: true, journal: false, thoughtRecords: true, assessments: true };

function emptyState(): State {
  return {
    checkIns: [], journal: [], thoughtRecords: [], activities: [], completions: [], assignments: [],
    assessments: [], safetyPlan: emptyPlan, messages: [], agenda: [],
    prefs: { onboarded: false, reminders: false, reminderTime: "20:00" },
    sharing: defaultSharing,
    goals: [], program: null, sleepLogs: [], worries: [], ladder: { fear: "", steps: [] },
    consentLog: [], sessionNotes: {}, invites: [], others: {},
    clinic: { ...DEFAULT_OUTCOME_SETTINGS, lowEngagementDays: 5 },
  };
}

function seedOthers(today: string): Pick<State, "others" | "sessionNotes"> {
  const others: Record<string, OtherClient> = {};
  const sessionNotes: State["sessionNotes"] = {};
  for (const c of clients.filter((x) => x.id !== "c1")) {
    const x = c.extras;
    others[c.id] = {
      assignments: c.assignments.map((a) => ({ ...a })),
      goals: (x?.goals ?? []).map((g) => ({
        id: uid(), title: g.title, why: g.why, createdBy: g.by, achieved: false,
        steps: g.steps.map(([text, done]) => ({ id: uid(), text, done })),
      })),
      program: x?.program ? { programId: x.program.programId, startDate: addDays(today, -x.program.daysAgo) } : null,
      messages: (x?.messages ?? []).map((m) => ({ id: uid(), from: m.from, at: `${addDays(today, -m.daysAgo)}T10:00:00`, body: m.body })),
    };
    sessionNotes[c.id] = (x?.sessions ?? []).map((n) => ({
      id: uid(), date: addDays(today, -n.daysAgo), format: n.format, summary: n.summary, observations: n.observations,
      interventions: n.interventions, plan: n.plan, riskReviewed: n.risk,
    }));
  }
  return { others, sessionNotes };
}

function initialState(): State {
  const today = todayISO();
  const seeded = seedOthers(today);
  const checkIns: CheckIn[] = starterMoods.map((mood, i) => ({
    date: addDays(today, -(starterMoods.length - i)),
    mood,
    feelings: [],
    tags: i % 3 === 0 ? ["Work"] : i % 4 === 0 ? ["Sleep"] : [],
  }));
  const kinds: ExerciseKind[] = ["breathing", "journal", "thought-record", "grounding", "breathing", "behavioral-activation"];
  const completions: Completion[] = kinds.map((kind, i) => ({ id: uid(), date: addDays(today, -(i + 1)), kind }));
  return {
    ...emptyState(),
    checkIns,
    journal: [
      {
        id: uid(),
        date: addDays(today, -2),
        prompt: "Describe a small moment you'd like to remember.",
        body: "Coffee on the porch before work. The light was really good and I wasn't rushing for once.",
        shared: false,
      },
    ],
    completions,
    program: { programId: "anxiety-skills", startDate: addDays(today, -10) },
    goals: [
      {
        id: uid(), title: "Speak up in team meetings", why: "I want my ideas to be heard.", createdBy: "therapist", achieved: false,
        steps: [
          { id: uid(), text: "Prepare one point before each meeting", done: true },
          { id: uid(), text: "Share it once this week", done: false },
          { id: uid(), text: "Ask one question in a larger meeting", done: false },
        ],
      },
    ],
    sleepLogs: [
      { id: uid(), date: addDays(today, -3), bedtime: "23:30", wake: "06:45", quality: 2 },
      { id: uid(), date: addDays(today, -2), bedtime: "23:00", wake: "07:00", quality: 3 },
      { id: uid(), date: addDays(today, -1), bedtime: "22:45", wake: "06:30", quality: 4 },
    ],
    others: seeded.others,
    sessionNotes: {
      ...seeded.sessionNotes,
      c1: [
        {
          id: uid(), date: addDays(today, -14), format: "Video",
          summary: "Reviewed the week. Anxiety peaks before team meetings. Practiced a thought record together.",
          observations: "Engaged and open. Slept poorly most of the week.",
          interventions: ["Cognitive restructuring", "Psychoeducation"],
          plan: "Try one thought record before the next meeting. Start tracking sleep.", riskReviewed: true,
        },
      ],
    },
    thoughtRecords: [
      {
        id: uid(),
        date: addDays(today, -5),
        situation: "Running late to a friend's dinner",
        thought: "They will think I do not care about them.",
        emotion: "Anxious",
        before: 70,
        evidenceFor: "I did not text ahead.",
        evidenceAgainst: "My friend has been late before and I never thought less of her. She texted a smiley face when I arrived.",
        balanced: "I was late, not careless. A quick text next time will help, and one late arrival does not define the friendship.",
        after: 35,
        shared: false,
        distortions: ["mind-reading", "catastrophizing"],
      },
    ],
    agenda: [{ id: uid(), text: "How do I prepare for the presentation next week?", covered: false }],
    assignments: [
      {
        id: "a-custom-1", title: "Notice one moment of calm", kind: "custom" as const, due: addDays(today, 3), status: "assigned" as const,
        instructions: "Once this week, when you notice yourself feeling a bit calmer, write down where you were, what you were doing and what you think helped. A sentence or two is plenty.",
      },
      ...clients[0].assignments.map((a) => ({ ...a })),
    ],
    messages: [
      {
        id: uid(),
        from: "therapist",
        at: `${addDays(today, -3)}T15:10:00`,
        body: "Nice work on the team-meeting thought record. When you have a minute this week, notice what the balanced thought feels like in the moment. No need to reply right away.",
      },
    ],
  };
}

interface StoreValue {
  ready: boolean;
  state: State;
  addCheckIn: (c: Omit<CheckIn, "date"> & { date?: string }) => void;
  addJournal: (j: Omit<JournalEntry, "id" | "date">) => void;
  addThoughtRecord: (t: Omit<ThoughtRecord, "id" | "date" | "shared">) => void;
  addActivity: (title: string, predicted: number) => void;
  completeActivity: (id: string, actual: number) => void;
  assignExercise: (kind: ExerciseKind, title: string, due: string) => void;
  /** Client answers a therapist-written assignment. */
  respondToAssignment: (id: string, text: string, shared: boolean) => void;
  addAssessment: (type: AssessmentType, answers: number[], score: number) => void;
  saveSafetyPlan: (plan: SafetyPlan) => void;
  sendMessage: (from: Message["from"], body: string) => void;
  setPrefs: (p: Partial<Prefs>) => void;
  addAgendaItem: (text: string) => void;
  removeAgendaItem: (id: string) => void;
  setAgendaCovered: (id: string, covered: boolean) => void;
  setRecordShared: (id: string, shared: boolean) => void;
  logCompletion: (kind: ExerciseKind) => void;
  setSharing: (key: keyof Sharing, value: boolean) => void;
  updateJournal: (id: string, patch: Partial<Pick<JournalEntry, "body" | "shared">>) => void;
  deleteJournal: (id: string) => void;
  addGoal: (g: Omit<Goal, "id" | "achieved" | "steps"> & { steps: string[] }) => void;
  toggleGoalStep: (goalId: string, stepId: string) => void;
  addGoalStep: (goalId: string, text: string) => void;
  setGoalAchieved: (goalId: string, achieved: boolean) => void;
  removeGoal: (goalId: string) => void;
  enrollProgram: (programId: string) => void;
  leaveProgram: () => void;
  addSleepLog: (l: Omit<SleepLog, "id">) => void;
  addWorry: (w: Omit<Worry, "id" | "date">) => void;
  setLadder: (l: Ladder) => void;
  addSessionNote: (clientId: string, n: Omit<SessionNote, "id">) => void;
  addInvite: (name: string, email: string) => void;
  removeInvite: (id: string) => void;
  setClinic: (c: Partial<ClinicSettings>) => void;
  addGoalFor: (clientId: string, g: { title: string; createdBy: Goal["createdBy"]; steps: string[] }) => void;
  addGoalStepFor: (clientId: string, goalId: string, text: string) => void;
  enrollProgramFor: (clientId: string, programId: string) => void;
  leaveProgramFor: (clientId: string) => void;
  assignExerciseFor: (clientId: string, kind: ExerciseKind, title: string, due: string) => void;
  /** Therapist writes their own assignment (a prompt or a task) for a client. */
  assignCustomFor: (clientId: string, title: string, instructions: string, due: string) => void;
  sendMessageFor: (clientId: string, from: Message["from"], body: string) => void;
  deleteAll: () => void;
  reset: () => void;
}

const Ctx = createContext<StoreValue | null>(null);

function complete(s: State, kind: ExerciseKind): State {
  let marked = false;
  const assignments = s.assignments.map((a) => {
    if (!marked && a.kind === kind && a.status !== "completed") {
      marked = true;
      return { ...a, status: "completed" as const };
    }
    return a;
  });
  return { ...s, assignments, completions: [...s.completions, { id: uid(), date: todayISO(), kind }] };
}

const patchOther = (s: State, id: string, fn: (o: OtherClient) => OtherClient): State => {
  const cur = s.others[id] ?? { goals: [], program: null, assignments: clients.find((c) => c.id === id)?.assignments ?? [], messages: [] };
  return { ...s, others: { ...s.others, [id]: fn(cur) } };
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(emptyState);
  const [ready, setReady] = useState(false);
  const lastWritten = useRef<string | null>(null);

  useEffect(() => {
    let next: State | null = null;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) next = { ...emptyState(), ...(JSON.parse(raw) as State) };
    } catch {
      /* ignore */
    }
    setState(next ?? initialState());
    setReady(true);
  }, []);

  // Keep two open tabs (client and therapist) in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY || !e.newValue || e.newValue === lastWritten.current) return;
      try {
        setState({ ...emptyState(), ...(JSON.parse(e.newValue) as State) });
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      const json = JSON.stringify(state);
      lastWritten.current = json;
      localStorage.setItem(KEY, json);
    } catch {
      /* storage can be unavailable; the demo still works in memory */
    }
  }, [state, ready]);

  const addCheckIn = useCallback((c: Omit<CheckIn, "date"> & { date?: string }) => {
    const date = c.date ?? todayISO();
    setState((s) => ({
      ...s,
      checkIns: [...s.checkIns.filter((x) => x.date !== date), { ...c, date }],
    }));
  }, []);

  const addJournal = useCallback((j: Omit<JournalEntry, "id" | "date">) => {
    setState((s) => complete({ ...s, journal: [{ ...j, id: uid(), date: todayISO() }, ...s.journal] }, "journal"));
  }, []);

  const addThoughtRecord = useCallback((t: Omit<ThoughtRecord, "id" | "date" | "shared">) => {
    setState((s) =>
      complete(
        { ...s, thoughtRecords: [{ ...t, id: uid(), date: todayISO(), shared: s.sharing.thoughtRecords }, ...s.thoughtRecords] },
        "thought-record",
      ),
    );
  }, []);

  const addActivity = useCallback((title: string, predicted: number) => {
    setState((s) => ({
      ...s,
      activities: [{ id: uid(), date: todayISO(), title, predicted, done: false }, ...s.activities],
    }));
  }, []);

  const completeActivity = useCallback((id: string, actual: number) => {
    setState((s) =>
      complete(
        { ...s, activities: s.activities.map((a) => (a.id === id ? { ...a, done: true, actual } : a)) },
        "behavioral-activation",
      ),
    );
  }, []);

  const assignExercise = useCallback((kind: ExerciseKind, title: string, due: string) => {
    setState((s) => ({
      ...s,
      assignments: [{ id: uid(), title, kind, due, status: "assigned" as const }, ...s.assignments],
    }));
  }, []);

  const respondToAssignment = useCallback((id: string, text: string, shared: boolean) => {
    setState((s) => ({
      ...s,
      assignments: s.assignments.map((a) =>
        a.id === id ? { ...a, status: "completed" as const, response: { text, date: todayISO(), shared } } : a,
      ),
    }));
  }, []);

  const addAssessment = useCallback((type: AssessmentType, answers: number[], score: number) => {
    setState((s) => ({
      ...s,
      assessments: [...s.assessments, { id: uid(), date: todayISO(), type, answers, score }],
    }));
  }, []);

  const saveSafetyPlan = useCallback((plan: SafetyPlan) => setState((s) => ({ ...s, safetyPlan: plan })), []);

  const sendMessage = useCallback((from: Message["from"], body: string) => {
    const now = new Date();
    const at = `${todayISO(now)}T${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:00`;
    setState((s) => ({ ...s, messages: [...s.messages, { id: uid(), from, at, body }] }));
  }, []);

  const setPrefs = useCallback((p: Partial<Prefs>) => setState((s) => ({ ...s, prefs: { ...s.prefs, ...p } })), []);
  const logCompletion = useCallback((kind: ExerciseKind) => setState((s) => complete(s, kind)), []);
  const setSharing = useCallback(
    (key: keyof Sharing, value: boolean) =>
      setState((s) => ({
        ...s,
        sharing: { ...s.sharing, [key]: value },
        consentLog: [{ id: uid(), at: new Date().toISOString(), key, value }, ...s.consentLog],
      })),
    [],
  );
  const addAgendaItem = useCallback((text: string) => {
    setState((s) => ({ ...s, agenda: [...s.agenda, { id: uid(), text, covered: false }] }));
  }, []);
  const removeAgendaItem = useCallback((id: string) => {
    setState((s) => ({ ...s, agenda: s.agenda.filter((a) => a.id !== id) }));
  }, []);
  const setAgendaCovered = useCallback((id: string, covered: boolean) => {
    setState((s) => ({ ...s, agenda: s.agenda.map((a) => (a.id === id ? { ...a, covered } : a)) }));
  }, []);
  const setRecordShared = useCallback((id: string, shared: boolean) => {
    setState((s) => ({ ...s, thoughtRecords: s.thoughtRecords.map((r) => (r.id === id ? { ...r, shared } : r)) }));
  }, []);

  const updateJournal = useCallback((id: string, patch: Partial<Pick<JournalEntry, "body" | "shared">>) => {
    setState((s) => ({ ...s, journal: s.journal.map((j) => (j.id === id ? { ...j, ...patch } : j)) }));
  }, []);
  const deleteJournal = useCallback((id: string) => setState((s) => ({ ...s, journal: s.journal.filter((j) => j.id !== id) })), []);
  const addGoal = useCallback((g: Omit<Goal, "id" | "achieved" | "steps"> & { steps: string[] }) => {
    setState((s) => ({
      ...s,
      goals: [...s.goals, { ...g, id: uid(), achieved: false, steps: g.steps.filter(Boolean).map((text) => ({ id: uid(), text, done: false })) }],
    }));
  }, []);
  const toggleGoalStep = useCallback((goalId: string, stepId: string) => {
    setState((s) => ({
      ...s,
      goals: s.goals.map((g) => (g.id === goalId ? { ...g, steps: g.steps.map((st) => (st.id === stepId ? { ...st, done: !st.done } : st)) } : g)),
    }));
  }, []);
  const addGoalStep = useCallback((goalId: string, text: string) => {
    setState((s) => ({
      ...s,
      goals: s.goals.map((g) => (g.id === goalId ? { ...g, steps: [...g.steps, { id: uid(), text, done: false }] } : g)),
    }));
  }, []);
  const setGoalAchieved = useCallback((goalId: string, achieved: boolean) => {
    setState((s) => ({ ...s, goals: s.goals.map((g) => (g.id === goalId ? { ...g, achieved } : g)) }));
  }, []);
  const removeGoal = useCallback((goalId: string) => setState((s) => ({ ...s, goals: s.goals.filter((g) => g.id !== goalId) })), []);
  const enrollProgram = useCallback((programId: string) => setState((s) => ({ ...s, program: { programId, startDate: todayISO() } })), []);
  const leaveProgram = useCallback(() => setState((s) => ({ ...s, program: null })), []);
  const addSleepLog = useCallback((l: Omit<SleepLog, "id">) => {
    setState((s) => {
      const next = { ...s, sleepLogs: [...s.sleepLogs.filter((x) => x.date !== l.date), { ...l, id: uid() }] };
      return s.sleepLogs.some((x) => x.date === l.date) ? next : complete(next, "sleep");
    });
  }, []);
  const addWorry = useCallback((w: Omit<Worry, "id" | "date">) => {
    setState((s) => ({ ...s, worries: [{ ...w, id: uid(), date: todayISO() }, ...s.worries] }));
  }, []);
  const setLadder = useCallback((l: Ladder) => setState((s) => ({ ...s, ladder: l })), []);
  const addSessionNote = useCallback((clientId: string, n: Omit<SessionNote, "id">) => {
    setState((s) => ({
      ...s,
      sessionNotes: { ...s.sessionNotes, [clientId]: [{ ...n, id: uid() }, ...(s.sessionNotes[clientId] ?? [])] },
    }));
  }, []);
  const addInvite = useCallback((name: string, email: string) => {
    setState((s) => ({ ...s, invites: [{ id: uid(), name, email, sentOn: todayISO() }, ...s.invites] }));
  }, []);
  const removeInvite = useCallback((id: string) => setState((s) => ({ ...s, invites: s.invites.filter((i) => i.id !== id) })), []);
  const setClinic = useCallback((c: Partial<ClinicSettings>) => setState((s) => ({ ...s, clinic: { ...s.clinic, ...c } })), []);
  const deleteAll = useCallback(() => setState({ ...emptyState(), prefs: { ...emptyState().prefs, onboarded: true } }), []);

  const addGoalFor = useCallback((id: string, g: { title: string; createdBy: Goal["createdBy"]; steps: string[] }) => {
    if (id === "c1") return addGoal(g);
    setState((s) => patchOther(s, id, (o) => ({
      ...o,
      goals: [...o.goals, { id: uid(), title: g.title, createdBy: g.createdBy, achieved: false, steps: g.steps.filter(Boolean).map((text) => ({ id: uid(), text, done: false })) }],
    })));
  }, [addGoal]);
  const addGoalStepFor = useCallback((id: string, goalId: string, text: string) => {
    if (id === "c1") return addGoalStep(goalId, text);
    setState((s) => patchOther(s, id, (o) => ({
      ...o,
      goals: o.goals.map((g) => (g.id === goalId ? { ...g, steps: [...g.steps, { id: uid(), text, done: false }] } : g)),
    })));
  }, [addGoalStep]);
  const enrollProgramFor = useCallback((id: string, programId: string) => {
    if (id === "c1") return enrollProgram(programId);
    setState((s) => patchOther(s, id, (o) => ({ ...o, program: { programId, startDate: todayISO() } })));
  }, [enrollProgram]);
  const leaveProgramFor = useCallback((id: string) => {
    if (id === "c1") return leaveProgram();
    setState((s) => patchOther(s, id, (o) => ({ ...o, program: null })));
  }, [leaveProgram]);
  const assignExerciseFor = useCallback((id: string, kind: ExerciseKind, title: string, due: string) => {
    if (id === "c1") return assignExercise(kind, title, due);
    setState((s) => patchOther(s, id, (o) => ({ ...o, assignments: [{ id: uid(), title, kind, due, status: "assigned" as const }, ...o.assignments] })));
  }, [assignExercise]);

  const assignCustomFor = useCallback((id: string, title: string, instructions: string, due: string) => {
    const item: Assignment = { id: uid(), title, kind: "custom", due, status: "assigned", instructions };
    if (id === "c1") return setState((s) => ({ ...s, assignments: [item, ...s.assignments] }));
    setState((s) => patchOther(s, id, (o) => ({ ...o, assignments: [item, ...o.assignments] })));
  }, []);
  const sendMessageFor = useCallback((id: string, from: Message["from"], body: string) => {
    if (id === "c1") return sendMessage(from, body);
    const now = new Date();
    const at = `${todayISO(now)}T${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:00`;
    setState((s) => patchOther(s, id, (o) => ({ ...o, messages: [...o.messages, { id: uid(), from, at, body }] })));
  }, [sendMessage]);

  const reset = useCallback(() => setState(initialState()), []);

  const value = useMemo<StoreValue>(
    () => ({
      ready, state, addCheckIn, addJournal, addThoughtRecord, addActivity, completeActivity, assignExercise, respondToAssignment, assignCustomFor,
      addAssessment, saveSafetyPlan, sendMessage, setPrefs, logCompletion, setSharing, reset,
      addAgendaItem, removeAgendaItem, setAgendaCovered, setRecordShared,
      updateJournal, deleteJournal, addGoal, toggleGoalStep, addGoalStep, setGoalAchieved, removeGoal, enrollProgram,
      leaveProgram, addSleepLog, addWorry, setLadder, addSessionNote, addInvite, removeInvite, setClinic, deleteAll,
      addGoalFor, addGoalStepFor, enrollProgramFor, leaveProgramFor, assignExerciseFor, sendMessageFor,
    }),
    [ready, state, addCheckIn, addJournal, addThoughtRecord, addActivity, completeActivity, assignExercise, respondToAssignment, assignCustomFor,
      addAssessment, saveSafetyPlan, sendMessage, setPrefs, logCompletion, setSharing, reset,
      addAgendaItem, removeAgendaItem, setAgendaCovered, setRecordShared,
      updateJournal, deleteJournal, addGoal, toggleGoalStep, addGoalStep, setGoalAchieved, removeGoal, enrollProgram,
      leaveProgram, addSleepLog, addWorry, setLadder, addSessionNote, addInvite, removeInvite, setClinic, deleteAll,
      addGoalFor, addGoalStepFor, enrollProgramFor, leaveProgramFor, assignExerciseFor, sendMessageFor],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): StoreValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside <StoreProvider>");
  return v;
}

/** Consecutive days with a check-in, ending today or yesterday. */
export function streakOf(checkIns: CheckIn[]): number {
  const dates = new Set(checkIns.map((c) => c.date));
  let day = todayISO();
  if (!dates.has(day)) day = addDays(day, -1);
  let n = 0;
  while (dates.has(day)) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}
