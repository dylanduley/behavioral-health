import { describe, expect, it } from "vitest";
import { formatClock, formatHours, hoursSlept } from "../src/lib/sleep";
import { goalProgress } from "../src/lib/goals";

describe("sleep", () => {
  it("handles crossing midnight", () => {
    expect(hoursSlept("23:00", "07:00")).toBe(8);
    expect(hoursSlept("22:30", "06:00")).toBe(7.5);
  });
  it("handles a same-day nap", () => {
    expect(hoursSlept("13:00", "14:30")).toBe(1.5);
  });
  it("formats hours and clock times", () => {
    expect(formatHours(7.5)).toBe("7h 30m");
    expect(formatHours(8)).toBe("8h");
    expect(formatClock("00:05")).toBe("12:05 AM");
    expect(formatClock("13:30")).toBe("1:30 PM");
  });
});

describe("goalProgress", () => {
  const base = { id: "g", title: "t", createdBy: "client" as const };
  it("counts completed steps", () => {
    const g = { ...base, achieved: false, steps: [{ id: "1", text: "a", done: true }, { id: "2", text: "b", done: false }] };
    expect(goalProgress(g)).toEqual({ done: 1, total: 2, pct: 50 });
  });
  it("uses the achieved flag when there are no steps", () => {
    expect(goalProgress({ ...base, achieved: true, steps: [] }).pct).toBe(100);
    expect(goalProgress({ ...base, achieved: false, steps: [] }).pct).toBe(0);
  });
});
