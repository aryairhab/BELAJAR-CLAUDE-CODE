import { describe, expect, it } from "vitest";
import { snapUpToBar } from "../src/beats";

describe("snapUpToBar", () => {
  it("rounds up to the next 60-frame bar", () => {
    expect(snapUpToBar(1)).toBe(60);
    expect(snapUpToBar(60)).toBe(60);
    expect(snapUpToBar(61)).toBe(120);
  });
});
