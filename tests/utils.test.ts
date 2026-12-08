import { describe, expect, it } from "vitest";
import { addDays, average, shortDate, todayISO } from "../src/lib/utils";

describe("utils", () => {
  it("formats a local date as YYYY-MM-DD", () => {
    expect(todayISO(new Date(2026, 11, 3))).toBe("2026-12-03");
  });
  it("adds and subtracts days across month boundaries", () => {
    expect(addDays("2026-12-03", -3)).toBe("2026-11-30");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
  it("formats short dates", () => {
    expect(shortDate("2026-12-03")).toBe("Dec 3");
  });
  it("averages, and handles an empty list", () => {
    expect(average([1, 2, 3])).toBe(2);
    expect(average([])).toBe(0);
  });
});
