import { describe, expect, it } from "vitest";
import { longDate, monthGrid, monthLabel } from "../src/lib/calendar";

describe("monthGrid", () => {
  const weeks = monthGrid(2026, 11); // December 2026 starts on a Tuesday

  it("builds whole weeks of seven", () => {
    expect(weeks.every((w) => w.length === 7)).toBe(true);
    expect(weeks).toHaveLength(5);
  });
  it("pads before the first day and after the last", () => {
    expect(weeks[0].slice(0, 2)).toEqual([null, null]);
    expect(weeks[0][2]).toBe("2026-12-01");
    expect(weeks[4][4]).toBe("2026-12-31");
    expect(weeks[4][5]).toBeNull();
  });
  it("includes every day exactly once", () => {
    expect(weeks.flat().filter((d) => d !== null)).toHaveLength(31);
  });
  it("handles a leap-year February", () => {
    expect(monthGrid(2028, 1).flat().filter((d) => d !== null)).toHaveLength(29);
  });
});

describe("labels", () => {
  it("formats month and long dates", () => {
    expect(monthLabel(2026, 11)).toBe("December 2026");
    expect(longDate("2026-12-03")).toBe("Thursday, December 3");
  });
});
