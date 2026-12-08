
export interface GoalStep { id: string; text: string; done: boolean }

export interface Goal {
  id: string;
  title: string;
  why?: string;
  steps: GoalStep[];
  createdBy: "client" | "therapist";
  achieved: boolean;
}

export interface ProgramEnrollment { programId: string; startDate: string }

export type SessionFormat = "Video" | "In person" | "Phone";

/** A clinician's private note about a session. Never shown to the client. */
export interface SessionNote {
  id: string;
  date: string;
  format: SessionFormat;
  summary: string;
  observations: string;
  interventions: string[];
  plan: string;
  riskReviewed: boolean;
}
