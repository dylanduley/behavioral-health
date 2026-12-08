import { describe, expect, it } from "vitest";
import { clients } from "../src/lib/seed";
import { programById } from "../src/lib/programs";
import { exerciseByKind } from "../src/lib/exercises";

describe("seed data for simulated clients", () => {
  const others = clients.filter((c) => c.id !== "c1");
  it("gives every simulated client extras", () => {
    for (const c of others) expect(c.extras).toBeDefined();
  });
  it("only references programs and exercises that exist", () => {
    for (const c of others) {
      if (c.extras?.program) expect(programById(c.extras.program.programId)).toBeDefined();
      for (const a of c.assignments) if (a.kind !== "custom") expect(exerciseByKind[a.kind]).toBeDefined();
    }
  });
  it("keeps sleep and quiet days plausible", () => {
    for (const c of others) {
      const { sleepAvg, quietDays } = c.extras!;
      if (sleepAvg !== null) { expect(sleepAvg).toBeGreaterThan(3); expect(sleepAvg).toBeLessThan(12); }
      if (quietDays !== null) expect(quietDays).toBeGreaterThan(-1);
    }
  });
  it("has the flagged clients showing disengagement or low mood context", () => {
    expect(clients.find((c) => c.id === "c2")!.extras!.quietDays).toBeGreaterThan(4);
  });
});
