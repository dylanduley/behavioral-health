import { describe, expect, it } from "vitest";
import { distortionNames, distortions } from "../src/lib/distortions";

describe("distortions", () => {
  it("has unique ids and at least one question each", () => {
    expect(new Set(distortions.map((d) => d.id)).size).toBe(distortions.length);
    expect(distortions.every((d) => d.ask.length >= 1 && d.plain.length > 0)).toBe(true);
  });
  it("maps ids to names and ignores unknown or missing ids", () => {
    expect(distortionNames(["mind-reading", "catastrophizing"])).toEqual(["Mind reading", "Catastrophizing"]);
    expect(distortionNames(["nope"])).toEqual([]);
    expect(distortionNames(undefined)).toEqual([]);
  });
});
