/** Thresholds are demo defaults, adjustable per clinic in Settings. */
export type Measure = "phq9" | "gad7";
export type OutcomeStatus = "worsening" | "remission" | "minimal" | "response" | "improving" | "no-change" | "insufficient";

export interface OutcomeSettings {
  /** Fraction of baseline the score must drop to count as a response (0.5 = 50%). */
  responseDrop: number;
  /** Points of rise (from baseline, or since the last score) that count as worsening. */
  phqWorsen: number;
  gadWorsen: number;
  /** Points of drop from baseline that count as meaningful improvement. */
  phqMeaningful: number;
  gadMeaningful: number;
}

export const DEFAULT_OUTCOME_SETTINGS: OutcomeSettings = {
  responseDrop: 0.5,
  phqWorsen: 4,
  gadWorsen: 3,
  phqMeaningful: 5,
  gadMeaningful: 4,
};

/** Scores below this are in the minimal range for both questionnaires. */
export const MINIMAL_BELOW = 5;

export interface Outcome {
  status: OutcomeStatus;
  label: string;
  detail: string;
  baseline: number | null;
  latest: number | null;
}

const labels: Record<OutcomeStatus, string> = {
  worsening: "Worsening",
  remission: "Remission range",
  minimal: "Minimal symptoms",
  response: "Responding",
  improving: "Improving",
  "no-change": "No clear change",
  insufficient: "Not enough data",
};

export function outcomeFor(measure: Measure, history: number[], settings: OutcomeSettings = DEFAULT_OUTCOME_SETTINGS): Outcome {
  if (history.length < 2) {
    return { status: "insufficient", label: labels.insufficient, detail: "Needs at least two scores.", baseline: history[0] ?? null, latest: history[0] ?? null };
  }
  const meaningful = measure === "phq9" ? settings.phqMeaningful : settings.gadMeaningful;
  const worsen = measure === "phq9" ? settings.phqWorsen : settings.gadWorsen;
  const baseline = history[0];
  const latest = history[history.length - 1];
  const prev = history[history.length - 2];
  const drop = baseline > 0 ? (baseline - latest) / baseline : 0;

  let status: OutcomeStatus;
  if (latest > prev && (latest - baseline >= worsen || latest - prev >= worsen)) status = "worsening";
  else if (latest < MINIMAL_BELOW && baseline >= MINIMAL_BELOW) status = "remission";
  else if (latest < MINIMAL_BELOW) status = "minimal";
  else if (drop >= settings.responseDrop) status = "response";
  else if (baseline - latest >= meaningful) status = "improving";
  else status = "no-change";

  const pct = Math.round(Math.abs(drop) * 100);
  const detail =
    latest === baseline
      ? `Baseline ${baseline}, unchanged`
      : `Baseline ${baseline} → ${latest} (${latest < baseline ? "−" : "+"}${baseline > 0 ? `${pct}%` : `${Math.abs(latest - baseline)} pts`})`;

  return { status, label: labels[status], detail, baseline, latest };
}

/** Higher means look at this client sooner. */
export function outcomeWeight(s: OutcomeStatus): number {
  return s === "worsening" ? 40 : s === "no-change" ? 8 : 0;
}
