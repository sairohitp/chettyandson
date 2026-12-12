import { describe, expect, it } from "vitest";
import { easter, nyseHolidays } from "./holidays";

const dates = (y: number) => nyseHolidays(y).map((h) => h.date);

describe("NYSE holidays", () => {
  it("matches the exchange's published 2026 calendar", () => {
    expect(dates(2026)).toEqual(["2026-01-01", "2026-01-19", "2026-02-16", "2026-04-03", "2026-05-25", "2026-06-19", "2026-07-03", "2026-09-07", "2026-11-26", "2026-12-25"]);
  });

  it("matches the exchange's published 2027 calendar", () => {
    expect(dates(2027)).toEqual(["2027-01-01", "2027-01-18", "2027-02-15", "2027-03-26", "2027-05-31", "2027-06-18", "2027-07-05", "2027-09-06", "2027-11-25", "2027-12-24"]);
  });

  it("observes no New Year's holiday when January 1 is a Saturday", () => {
    expect(dates(2022)[0]).toBe("2022-01-17");
    expect(dates(2028)).not.toContain("2027-12-31");
  });

  it("computes Easter Sunday", () => {
    expect(easter(2025)).toEqual({ month: 4, day: 20 });
    expect(easter(2026)).toEqual({ month: 4, day: 5 });
    expect(easter(2027)).toEqual({ month: 3, day: 28 });
  });
});
