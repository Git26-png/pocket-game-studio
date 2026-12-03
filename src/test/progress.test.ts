import { describe, expect, it } from "vitest";
import { multiplier, nextStreak } from "@/lib/progress";
import { QUESTIONS, SUBJECTS } from "@/lib/questions";

describe("rules", () => {
  it("has at least 10 questions per subject, 40 total", () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(40);
    for (const s of SUBJECTS) expect(QUESTIONS.filter((q) => q.subject === s).length).toBeGreaterThanOrEqual(10);
  });
  it("combo multiplier grows and caps at x3", () => {
    expect(multiplier(0)).toBe(1); expect(multiplier(2)).toBe(1.5); expect(multiplier(20)).toBe(3);
  });
  it("daily streak continues on consecutive days and resets after a gap", () => {
    const s = nextStreak({ last: "2026-12-02", count: 3, best: 3 }, "2026-12-03");
    expect(s.count).toBe(4);
    expect(nextStreak(s, "2026-12-06").count).toBe(1);
  });
});
