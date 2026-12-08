// PHQ-9 and GAD-7 are free to use without permission. Wording is the standard published text.
import { gad7Band, phq9Band } from "./scores";
import type { AssessmentType } from "./store";

export interface Questionnaire {
  type: AssessmentType;
  name: string;
  short: string;
  intro: string;
  items: string[];
  max: number;
  band: (score: number) => string;
}

export const answerOptions = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "Several days" },
  { value: 2, label: "More than half the days" },
  { value: 3, label: "Nearly every day" },
] as const;

export const questionnaires: Record<AssessmentType, Questionnaire> = {
  phq9: {
    type: "phq9",
    name: "PHQ-9",
    short: "Mood check-up",
    intro: "Over the last 2 weeks, how often have you been bothered by any of the following problems?",
    max: 27,
    band: phq9Band,
    items: [
      "Little interest or pleasure in doing things",
      "Feeling down, depressed, or hopeless",
      "Trouble falling or staying asleep, or sleeping too much",
      "Feeling tired or having little energy",
      "Poor appetite or overeating",
      "Feeling bad about yourself, or that you are a failure or have let yourself or your family down",
      "Trouble concentrating on things, such as reading or watching television",
      "Moving or speaking so slowly that other people could have noticed, or being so fidgety or restless that you have been moving around a lot more than usual",
      "Thoughts that you would be better off dead, or of hurting yourself in some way",
    ],
  },
  gad7: {
    type: "gad7",
    name: "GAD-7",
    short: "Anxiety check-up",
    intro: "Over the last 2 weeks, how often have you been bothered by the following problems?",
    max: 21,
    band: gad7Band,
    items: [
      "Feeling nervous, anxious, or on edge",
      "Not being able to stop or control worrying",
      "Worrying too much about different things",
      "Trouble relaxing",
      "Being so restless that it is hard to sit still",
      "Becoming easily annoyed or irritable",
      "Feeling afraid, as if something awful might happen",
    ],
  },
};

export function scoreOf(answers: number[]): number {
  return answers.reduce((a, b) => a + b, 0);
}

/** PHQ-9 item 9 (index 8) asks about thoughts of self-harm. Any answer above 0 needs a careful response. */
export function hasSelfHarmFlag(type: AssessmentType, answers: number[]): boolean {
  return type === "phq9" && (answers[8] ?? 0) > 0;
}
