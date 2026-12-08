import { describe, expect, it } from "vitest";
import { hasSelfHarmFlag, questionnaires, scoreOf } from "../src/lib/assessments";
import { gad7Band, phq9Band } from "../src/lib/scores";

describe("score bands", () => {
  it("maps PHQ-9 scores to the standard bands", () => {
    expect(phq9Band(4)).toBe("Minimal");
    expect(phq9Band(9)).toBe("Mild");
    expect(phq9Band(10)).toBe("Moderate");
    expect(phq9Band(15)).toBe("Moderately severe");
    expect(phq9Band(20)).toBe("Severe");
  });
  it("maps GAD-7 scores to the standard bands", () => {
    expect(gad7Band(4)).toBe("Minimal");
    expect(gad7Band(9)).toBe("Mild");
    expect(gad7Band(14)).toBe("Moderate");
    expect(gad7Band(15)).toBe("Severe");
  });
});

describe("questionnaires", () => {
  it("has the right number of items and maximum scores", () => {
    expect(questionnaires.phq9.items).toHaveLength(9);
    expect(questionnaires.phq9.max).toBe(27);
    expect(questionnaires.gad7.items).toHaveLength(7);
    expect(questionnaires.gad7.max).toBe(21);
  });
  it("sums answers", () => {
    expect(scoreOf([0, 1, 2, 3])).toBe(6);
  });
  it("flags any PHQ-9 item 9 answer above zero, and only on the PHQ-9", () => {
    const answers = [0, 0, 0, 0, 0, 0, 0, 0, 1];
    expect(hasSelfHarmFlag("phq9", answers)).toBe(true);
    expect(hasSelfHarmFlag("phq9", [0, 0, 0, 0, 0, 0, 0, 0, 0])).toBe(false);
    expect(hasSelfHarmFlag("gad7", answers)).toBe(false);
  });
});
