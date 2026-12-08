import { describe, expect, it } from "vitest";
import { journalToText, searchJournal } from "../src/lib/export";
import { DEFAULT_OUTCOME_SETTINGS, outcomeFor } from "../src/lib/outcomes";

const entries = [
  { id: "1", date: "2026-12-02", prompt: "A good moment", body: "Coffee on the porch", shared: false },
  { id: "2", date: "2026-12-01", prompt: "What worried you", body: "Presentation next week", shared: true },
];

describe("journal helpers", () => {
  it("searches body and prompt, ignoring case", () => {
    expect(searchJournal(entries, "PORCH").map((e) => e.id)).toEqual(["1"]);
    expect(searchJournal(entries, "worried").map((e) => e.id)).toEqual(["2"]);
    expect(searchJournal(entries, "  ")).toHaveLength(2);
    expect(searchJournal(entries, "zzz")).toHaveLength(0);
  });
  it("exports oldest first and marks shared entries", () => {
    const text = journalToText(entries);
    expect(text.indexOf("2026-12-01")).toBeLessThan(text.indexOf("2026-12-02"));
    expect(text).toContain("shared with therapist");
    expect(journalToText([])).toContain("No journal entries");
  });
});

describe("clinic thresholds", () => {
  it("defaults match the original behavior", () => {
    expect(outcomeFor("phq9", [20, 14, 9], DEFAULT_OUTCOME_SETTINGS).status).toBe("response");
  });
  it("a stricter response threshold changes the label", () => {
    expect(outcomeFor("phq9", [20, 14, 9], { ...DEFAULT_OUTCOME_SETTINGS, responseDrop: 0.7 }).status).toBe("improving");
  });
  it("a lower worsening threshold flags smaller rises", () => {
    expect(outcomeFor("phq9", [10, 10, 12]).status).not.toBe("worsening");
    expect(outcomeFor("phq9", [10, 10, 12], { ...DEFAULT_OUTCOME_SETTINGS, phqWorsen: 2 }).status).toBe("worsening");
  });
});
