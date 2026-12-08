import { describe, expect, it } from "vitest";
import { outcomeFor, outcomeWeight } from "../src/lib/outcomes";
import { clients } from "../src/lib/seed";

const phq = (id: string) => outcomeFor("phq9", clients.find((c) => c.id === id)!.phqHistory.map((p) => p.value));
const gad = (id: string) => outcomeFor("gad7", clients.find((c) => c.id === id)!.gadHistory.map((p) => p.value));

describe("outcomeFor", () => {
  it("needs two scores", () => {
    expect(outcomeFor("phq9", [12]).status).toBe("insufficient");
    expect(outcomeFor("phq9", []).status).toBe("insufficient");
  });
  it("calls a drop of 50% or more a response", () => {
    expect(outcomeFor("phq9", [20, 14, 9]).status).toBe("response");
  });
  it("calls a latest score under 5 remission when baseline was higher, otherwise minimal", () => {
    expect(outcomeFor("phq9", [14, 8, 4]).status).toBe("remission");
    expect(outcomeFor("phq9", [3, 2]).status).toBe("minimal");
  });
  it("flags a rise as worsening", () => {
    expect(outcomeFor("phq9", [10, 11, 15]).status).toBe("worsening");
    expect(outcomeFor("gad7", [8, 9, 12]).status).toBe("worsening");
  });
  it("does not flag a small wobble", () => {
    expect(outcomeFor("phq9", [12, 11, 12]).status).toBe("no-change");
  });
  it("calls a meaningful but sub-50% drop improving", () => {
    expect(outcomeFor("phq9", [15, 13, 10]).status).toBe("improving");
  });
  it("formats the detail with baseline, latest and percent change", () => {
    expect(outcomeFor("phq9", [15, 9]).detail).toBe("Baseline 15 → 9 (−40%)");
    expect(outcomeFor("phq9", [10, 10]).detail).toBe("Baseline 10, unchanged");
  });
});

describe("seed clients", () => {
  it("produce the statuses the demo is designed around", () => {
    expect(phq("c1").status).toBe("improving");
    expect(gad("c1").status).toBe("improving");
    expect(phq("c2").status).toBe("no-change");
    expect(phq("c3").status).toBe("worsening");
    expect(phq("c4").status).toBe("response");
    expect(gad("c4").status).toBe("remission");
  });
});

describe("outcomeWeight", () => {
  it("prioritizes worsening above no change above everything else", () => {
    expect(outcomeWeight("worsening")).toBeGreaterThan(outcomeWeight("no-change"));
    expect(outcomeWeight("no-change")).toBeGreaterThan(outcomeWeight("response"));
  });
});
