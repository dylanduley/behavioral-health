// All data is synthetic. No real patient information is used anywhere in this demo.
import type { SessionFormat } from "./domain";
import type { ExerciseKind } from "./exercises";

/** Mood is a 1-7 valence scale: 1 very unpleasant, 4 neutral, 7 very pleasant. */
export type Mood = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const moodLabels: Record<Mood, string> = {
  1: "Very unpleasant",
  2: "Unpleasant",
  3: "Slightly unpleasant",
  4: "Neutral",
  5: "Slightly pleasant",
  6: "Pleasant",
  7: "Very pleasant",
};

export const DEMO_TODAY = "2026-12-03";

export interface Point { label: string; value: number }

export interface Assignment {
  id: string;
  title: string;
  /** A built-in exercise, or "custom" for something the therapist wrote. */
  kind: ExerciseKind | "custom";
  due: string;
  status: "assigned" | "in-progress" | "completed";
  /** Instructions the therapist wrote, for custom assignments. */
  instructions?: string;
  /** The client's written response to a custom assignment. */
  response?: { text: string; date: string; shared: boolean };
}

export interface SharedEntry {
  id: string;
  date: string;
  kind: "Journal" | "Thought record";
  title: string;
  excerpt: string;
}

/** Simulated activity for clients other than the live persona. Dates are offsets so the demo never goes stale. */
export interface ClientExtras {
  goals: { title: string; why?: string; by: "client" | "therapist"; steps: [string, boolean][] }[];
  program: { programId: string; daysAgo: number } | null;
  sleepAvg: number | null;
  quietDays: number | null;
  sessions: { daysAgo: number; format: SessionFormat; summary: string; observations: string; interventions: string[]; plan: string; risk: boolean }[];
  messages: { from: "client" | "therapist"; daysAgo: number; body: string }[];
}

export interface Client {
  id: string;
  name: string;
  initials: string;
  pronouns: string;
  since: string;
  adherence: number; // % of expected check-ins completed, last 14 days
  phq9: number;
  gad7: number;
  flag?: "low-mood-streak" | "missed-checkins";
  mood14: number[]; // 1-7, oldest first. 0 = no check-in that day
  phqHistory: Point[];
  gadHistory: Point[];
  assignments: Assignment[];
  shared: SharedEntry[];
  /** Next appointment, relative to today so the demo never shows a past date. */
  nextSession: { inDays: number; time: string; format: "Video" | "In person" };
  focus: string;
  /** Things the client wants to discuss next session. */
  agenda: string[];
  extras?: ClientExtras;
}

export const clients: Client[] = [
  {
    id: "c1",
    name: "Alex Rivera",
    initials: "AR",
    pronouns: "they/them",
    since: "Sep 2026",
    adherence: 86,
    phq9: 9,
    gad7: 7,
    mood14: [3, 4, 3, 4, 4, 5, 4, 5, 5, 4, 5, 5, 6, 5],
    phqHistory: [
      { label: "Sep 15", value: 15 },
      { label: "Oct 6", value: 13 },
      { label: "Oct 27", value: 12 },
      { label: "Nov 10", value: 11 },
      { label: "Nov 24", value: 9 },
    ],
    gadHistory: [
      { label: "Sep 15", value: 12 },
      { label: "Oct 6", value: 10 },
      { label: "Oct 27", value: 9 },
      { label: "Nov 10", value: 8 },
      { label: "Nov 24", value: 7 },
    ],
    assignments: [
      { id: "a1", title: "Thought record: work presentation", kind: "thought-record", due: "2026-12-05", status: "in-progress" },
      { id: "a2", title: "Evening journal prompt", kind: "journal", due: "2026-12-04", status: "completed" },
      { id: "a3", title: "Schedule one pleasant activity", kind: "behavioral-activation", due: "2026-12-06", status: "assigned" },
    ],
    shared: [
      {
        id: "s1",
        date: "2026-12-01",
        kind: "Thought record",
        title: "Team meeting",
        excerpt:
          "Thought: \"Everyone noticed I stumbled.\" After weighing the evidence, I noticed only one person commented, and it was kind.",
      },
      {
        id: "s2",
        date: "2026-11-28",
        kind: "Journal",
        title: "Walk after dinner",
        excerpt: "Went out for twenty minutes even though I didn't feel like it. Felt lighter afterwards.",
      },
    ],
    nextSession: { inDays: 3, time: "2:00 PM", format: "Video" },
    focus: "Social anxiety at work; perfectionism",
    agenda: ["How do I prepare for the presentation next week?"],
  },
  {
    id: "c2",
    name: "Jordan Lee",
    initials: "JL",
    pronouns: "she/her",
    since: "Aug 2026",
    adherence: 43,
    phq9: 14,
    gad7: 12,
    flag: "missed-checkins",
    mood14: [3, 3, 0, 2, 0, 0, 3, 0, 2, 0, 0, 0, 3, 0],
    phqHistory: [
      { label: "Aug 25", value: 17 },
      { label: "Sep 22", value: 15 },
      { label: "Oct 20", value: 13 },
      { label: "Nov 17", value: 14 },
    ],
    gadHistory: [
      { label: "Aug 25", value: 14 },
      { label: "Sep 22", value: 13 },
      { label: "Oct 20", value: 11 },
      { label: "Nov 17", value: 12 },
    ],
    assignments: [
      { id: "a4", title: "Paced breathing before bed", kind: "breathing", due: "2026-12-05", status: "assigned" },
      { id: "a5", title: "Plan a good thing", kind: "behavioral-activation", due: "2026-12-04", status: "assigned" },
    ],
    shared: [],
    nextSession: { inDays: 1, time: "10:00 AM", format: "Video" },
    focus: "Depressed mood; sleep difficulties",
    agenda: ["Sleep has been bad again", "I stopped checking in and I am not sure why"],
    extras: {
      goals: [
        { title: "Get to bed at a regular time", why: "I am exhausted and it makes everything harder.", by: "therapist", steps: [["Pick a target bedtime", true], ["Screens off 30 minutes before", false], ["Keep it for five nights", false]] },
      ],
      program: { programId: "sleep-worry", daysAgo: 16 },
      sleepAvg: 5.4,
      quietDays: 6,
      sessions: [
        { daysAgo: 12, format: "Video", summary: "Low energy and poor sleep most nights. Stopped doing activities that used to help.", observations: "Flat affect, slowed speech. Said little unprompted.", interventions: ["Behavioral activation", "Sleep work"], plan: "One small activity per day. Start a sleep diary.", risk: true },
        { daysAgo: 26, format: "In person", summary: "Intake follow-up. Agreed on goals around sleep and mood.", observations: "Guarded but engaged.", interventions: ["Psychoeducation", "Self-monitoring"], plan: "Complete PHQ-9 and GAD-7 weekly.", risk: true },
      ],
      messages: [
        { from: "therapist", daysAgo: 5, body: "Thinking of you. No pressure to do the whole plan, even one check-in this week would be great." },
      ],
    },
  },
  {
    id: "c3",
    name: "Sam Patel",
    initials: "SP",
    pronouns: "he/him",
    since: "Oct 2026",
    adherence: 71,
    phq9: 17,
    gad7: 10,
    flag: "low-mood-streak",
    mood14: [3, 3, 2, 2, 3, 2, 2, 1, 2, 2, 1, 2, 1, 2],
    phqHistory: [
      { label: "Oct 12", value: 13 },
      { label: "Nov 2", value: 15 },
      { label: "Nov 23", value: 17 },
    ],
    gadHistory: [
      { label: "Oct 12", value: 9 },
      { label: "Nov 2", value: 10 },
      { label: "Nov 23", value: 10 },
    ],
    assignments: [
      { id: "a6", title: "Thought record: self-criticism", kind: "thought-record", due: "2026-12-04", status: "in-progress" },
    ],
    shared: [
      {
        id: "s3",
        date: "2026-12-02",
        kind: "Journal",
        title: "Hard day",
        excerpt: "Stayed in bed most of the morning. I keep telling myself I should be further along by now.",
      },
    ],
    nextSession: { inDays: 2, time: "4:30 PM", format: "In person" },
    focus: "Depression; rumination",
    agenda: ["I feel like I am not getting better"],
    extras: {
      goals: [
        { title: "Get out of the house three times a week", why: "I want to feel less stuck.", by: "client", steps: [["Walk to the corner shop", true], ["Coffee with a friend", false]] },
        { title: "Notice and name my harsh thoughts", by: "therapist", steps: [["Complete two thought records", false]] },
      ],
      program: { programId: "mood-lift", daysAgo: 9 },
      sleepAvg: 6.1,
      quietDays: 1,
      sessions: [
        { daysAgo: 7, format: "In person", summary: "Ruminating on work mistakes. Mood has been consistently low. Tried a thought record in session.", observations: "Tearful at points. Open to trying new skills.", interventions: ["Cognitive restructuring", "Behavioral activation"], plan: "Daily check-in. One planned activity each day.", risk: true },
      ],
      messages: [
        { from: "client", daysAgo: 2, body: "I did the walk but did not enjoy it. Not sure this is working." },
        { from: "therapist", daysAgo: 2, body: "Thank you for telling me, and for doing the walk. Let us look at that gap between what you expected and what you felt on Thursday." },
      ],
    },
  },
  {
    id: "c4",
    name: "Casey Morgan",
    initials: "CM",
    pronouns: "they/them",
    since: "Jun 2026",
    adherence: 94,
    phq9: 5,
    gad7: 4,
    mood14: [5, 5, 6, 5, 6, 6, 5, 6, 6, 7, 6, 6, 6, 7],
    phqHistory: [
      { label: "Jun 8", value: 14 },
      { label: "Aug 3", value: 10 },
      { label: "Oct 5", value: 7 },
      { label: "Nov 30", value: 5 },
    ],
    gadHistory: [
      { label: "Jun 8", value: 11 },
      { label: "Aug 3", value: 8 },
      { label: "Oct 5", value: 5 },
      { label: "Nov 30", value: 4 },
    ],
    assignments: [
      { id: "a7", title: "Relapse-prevention plan", kind: "journal", due: "2026-12-10", status: "assigned" },
    ],
    shared: [],
    nextSession: { inDays: 4, time: "1:00 PM", format: "Video" },
    focus: "Maintenance; relapse prevention",
    agenda: [],
    extras: {
      goals: [
        { title: "Keep my routine through the busy season", why: "Stay well.", by: "client", steps: [["Weekly check-in", true], ["Morning walk", true], ["Plan a rest day each week", false]] },
      ],
      program: null,
      sleepAvg: 7.6,
      quietDays: 0,
      sessions: [
        { daysAgo: 14, format: "Video", summary: "Doing well. Reviewed early warning signs and what has helped before.", observations: "Bright, engaged. Confident using skills independently.", interventions: ["Relapse prevention", "Self-monitoring"], plan: "Move to fortnightly sessions. Keep weekly check-ins.", risk: true },
      ],
      messages: [
        { from: "client", daysAgo: 4, body: "Busy week but still walking each morning. Feeling good." },
      ],
    },
  },
];

export function getClient(id: string): Client | undefined {
  return clients.find((c) => c.id === id);
}

export const starterMoods: Mood[] = [3, 4, 3, 4, 4, 5, 4, 5, 5, 4, 5, 5, 6, 5];

/** "Thu, Dec 10 at 2:00 PM" for a client's next session, counted from `from`. */
export function nextSessionLabel(c: Client, from: Date = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() + c.nextSession.inDays);
  return `${d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} at ${c.nextSession.time}`;
}

/** The next session as a Date, for calendar files. */
export function nextSessionDate(c: Client, from: Date = new Date()): Date {
  const d = new Date(from);
  d.setDate(d.getDate() + c.nextSession.inDays);
  const [hm, ap] = c.nextSession.time.split(" ");
  const [h, m] = hm.split(":").map(Number);
  d.setHours((h % 12) + (ap === "PM" ? 12 : 0), m, 0, 0);
  return d;
}
