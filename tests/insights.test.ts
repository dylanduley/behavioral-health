import { describe, expect, it } from "vitest";
import { computeTrend, talkingPoints, trendMessage } from "../src/lib/insights";

const base = { trend: null, checkedInDays: 7, item9: false, phqDelta: null, gadDelta: null, openAssignments: 0, newShared: 0, agendaOpen: 0 };

describe("computeTrend", () => {
  it("detects an upward trend", () => {
    const t = computeTrend([3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5]);
    expect(t?.direction).toBe("up");
  });
  it("detects a downward trend", () => {
    expect(computeTrend([5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3])?.direction).toBe("down");
  });
  it("calls small changes steady", () => {
    expect(computeTrend([4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4])?.direction).toBe("steady");
  });
  it("ignores missing days (zeros) and returns null without enough data", () => {
    expect(computeTrend([0, 0, 3, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0])).toBeNull();
  });
});

describe("trendMessage", () => {
  it("asks for more data when there is no trend", () => {
    expect(trendMessage(null)).toContain("few more check-ins");
  });
});

describe("talkingPoints", () => {
  it("puts the item 9 prompt first", () => {
    const points = talkingPoints({ ...base, item9: true, checkedInDays: 2 });
    expect(points[0]).toContain("item 9");
  });
  it("notes low check-in engagement", () => {
    expect(talkingPoints({ ...base, checkedInDays: 2 }).join(" ")).toContain("Few check-ins");
  });
  it("reports meaningful questionnaire changes only", () => {
    expect(talkingPoints({ ...base, phqDelta: 4 }).join(" ")).toContain("PHQ-9 rose by 4");
    expect(talkingPoints({ ...base, phqDelta: 1 }).join(" ")).not.toContain("PHQ-9");
  });
  it("mentions agenda items the client added", () => {
    expect(talkingPoints({ ...base, agendaOpen: 2 }).join(" ")).toContain("added 2 items to the agenda");
    expect(talkingPoints({ ...base, agendaOpen: 1 }).join(" ")).toContain("added 1 item to the agenda");
  });
  it("has a fallback when nothing stands out", () => {
    expect(talkingPoints(base)).toEqual(["No flags this week. Consider revisiting goals."]);
  });
});
