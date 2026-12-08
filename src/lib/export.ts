import type { State, JournalEntry } from "./store";

/** Everything the client owns, as plain data. Therapist-owned data (session notes, invites, clinic settings) is excluded. */
export function clientExport(state: State) {
  const { checkIns, journal, thoughtRecords, activities, completions, assessments, safetyPlan, messages, goals, program, sleepLogs, worries, ladder, consentLog, sharing, prefs } = state;
  return { exportedAt: new Date().toISOString(), checkIns, journal, thoughtRecords, activities, completions, assessments, safetyPlan, messages, goals, program, sleepLogs, worries, ladder, sharing, consentLog, prefs };
}

export function journalToText(entries: JournalEntry[]): string {
  if (entries.length === 0) return "No journal entries.\n";
  return [...entries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => `${e.date}${e.shared ? " (shared with therapist)" : ""}\n${e.prompt}\n\n${e.body}\n`)
    .join("\n---\n\n");
}

export function searchJournal(entries: JournalEntry[], query: string): JournalEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return entries;
  return entries.filter((e) => e.body.toLowerCase().includes(q) || e.prompt.toLowerCase().includes(q));
}

export const sharingLabels = { mood: "Mood check-ins", thoughtRecords: "Thought records", assessments: "Questionnaire results", journal: "Journal entries" } as const;
