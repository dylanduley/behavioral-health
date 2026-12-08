import { describe, expect, it } from "vitest";
import { weeklyReview } from "../src/lib/review";
import type { CheckIn, Completion, ThoughtRecord } from "../src/lib/store";

const ci = (date: string, mood: number, tags: string[] = []): CheckIn => ({ date, mood, feelings: [], tags });
const comp = (date: string): Completion => ({ id: date, date, kind: "breathing" });
const record = (date: string, before: number, after: number): ThoughtRecord => ({
  id: date, date, situation: "s", thought: "t", emotion: "Anxious", before, evidenceFor: "", evidenceAgainst: "", balanced: "b", after, shared: false,
});

const today = "2026-12-03"; // window: 2026-11-27 to 2026-12-03; previous: 2026-11-20 to 2026-11-26

describe("weeklyReview", () => {
  const input = {
    checkIns: [
      ci("2026-11-27", 4, ["Work"]), ci("2026-11-28", 6, ["Exercise", "Friends"]), ci("2026-11-30", 6, ["Exercise"]),
      ci("2026-12-02", 2, ["Work"]), ci("2026-12-03", 5),
      ci("2026-11-22", 3), ci("2026-11-24", 3),
    ],
    completions: [comp("2026-12-01"), comp("2026-12-02"), comp("2026-11-10")],
    thoughtRecords: [record("2026-12-01", 70, 40), record("2026-11-01", 60, 60)],
  };
  const r = weeklyReview(input, today);

  it("counts check-in days and averages mood against the prior week", () => {
    expect(r.checkedInDays).toBe(5);
    expect(r.avgMood).toBeCloseTo(4.6);
    expect(r.prevAvgMood).toBe(3);
    expect(r.delta).toBeCloseTo(1.6);
  });
  it("finds the brightest and hardest days", () => {
    expect(r.best).toEqual({ date: "2026-11-28", mood: 6 });
    expect(r.hardest).toEqual({ date: "2026-12-02", mood: 2 });
  });
  it("picks the tag that goes with better days, needing at least two uses", () => {
    expect(r.topTag?.tag).toBe("Exercise");
    expect(r.topTag?.n).toBe(2);
  });
  it("counts only this week's exercises and records, and averages relief", () => {
    expect(r.exercises).toBe(2);
    expect(r.records).toBe(1);
    expect(r.avgRelief).toBe(30);
  });
  it("handles an empty week without dividing by zero", () => {
    const empty = weeklyReview({ checkIns: [], completions: [], thoughtRecords: [] }, today);
    expect(empty.avgMood).toBeNull();
    expect(empty.delta).toBeNull();
    expect(empty.best).toBeNull();
    expect(empty.avgRelief).toBeNull();
  });
});
