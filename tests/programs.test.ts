import { describe, expect, it } from "vitest";
import { currentWeek, isFinished, programStatus, programs } from "../src/lib/programs";

describe("programs", () => {
  it("starts in week 1 and moves one week every seven days", () => {
    expect(currentWeek("2026-12-01", "2026-12-01", 4)).toBe(1);
    expect(currentWeek("2026-12-01", "2026-12-07", 4)).toBe(1);
    expect(currentWeek("2026-12-01", "2026-12-08", 4)).toBe(2);
    expect(currentWeek("2026-11-23", "2026-12-03", 4)).toBe(2);
  });
  it("caps at the last week and reports finished", () => {
    expect(currentWeek("2026-01-01", "2026-12-01", 4)).toBe(4);
    expect(isFinished("2026-11-01", "2026-12-03", 4)).toBe(true);
    expect(isFinished("2026-11-25", "2026-12-03", 4)).toBe(false);
  });
  it("treats a future start date as week 1", () => {
    expect(currentWeek("2026-12-10", "2026-12-03", 4)).toBe(1);
  });
  it("marks items done only when completed since the week began", () => {
    const st = programStatus(
      { programId: "anxiety-skills", startDate: "2026-11-23" },
      "2026-12-03",
      [{ kind: "grounding", date: "2026-12-01" }, { kind: "breathing", date: "2026-11-24" }],
    )!;
    expect(st.week).toBe(2);
    expect(st.items.find((i) => i.kind === "grounding")?.done).toBe(true);
    expect(st.items.find((i) => i.kind === "breathing")?.done).toBe(false);
  });
  it("returns null with no enrollment and unknown completion as null", () => {
    expect(programStatus(null, "2026-12-03", [])).toBeNull();
    expect(programStatus({ programId: "mood-lift", startDate: "2026-12-01" }, "2026-12-03", null)!.items[0].done).toBeNull();
  });
  it("every program week has at least one exercise", () => {
    for (const p of programs) for (const w of p.weeks) expect(w.kinds.length).toBeGreaterThan(0);
  });
});
