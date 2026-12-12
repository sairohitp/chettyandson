import { describe, expect, it } from "vitest";
import { CITIES, cityStatus, getCity } from "./markets";

const city = (id: string) => CITIES.find((c) => c.id === id)!;

describe("city status", () => {
  it("shows the Singapore lunch break", () => {
    // Wednesday 2026-12-09 12:30 in Singapore (UTC+8) is 04:30 UTC.
    expect(cityStatus(city("singapore"), new Date("2026-12-09T04:30:00Z")).market).toBe("break");
    expect(cityStatus(city("singapore"), new Date("2026-12-09T05:30:00Z")).market).toBe("open");
  });

  it("opens the NYSE at 09:30 New York time, including across daylight saving", () => {
    expect(cityStatus(city("new-york"), new Date("2026-12-09T14:29:00Z")).market).toBe("closed");
    expect(cityStatus(city("new-york"), new Date("2026-12-09T14:30:00Z")).market).toBe("open");
    // In July New York is UTC-4.
    expect(cityStatus(city("new-york"), new Date("2026-07-08T13:30:00Z")).market).toBe("open");
    expect(cityStatus(city("new-york"), new Date("2026-07-08T20:00:00Z")).market).toBe("closed");
  });

  it("is closed at weekends", () => {
    const saturday = new Date("2026-12-12T15:00:00Z");
    for (const c of CITIES) {
      const s = cityStatus(c, saturday);
      if (s.weekday === "Sat" || s.weekday === "Sun") {
        expect(s.market).toBe("closed");
        expect(s.officeOpen).toBe(false);
      }
    }
  });

  it("formats local time on a 24-hour clock", () => {
    expect(cityStatus(city("mumbai"), new Date("2026-12-09T00:00:00Z")).time).toBe("05:30:00");
  });

  it("falls back to New York for an unknown city", () => {
    expect(getCity("atlantis").id).toBe("new-york");
    expect(getCity("london").id).toBe("london");
  });

  it("keeps each city within the provider's free-plan rate of 8 symbols per request", () => {
    for (const c of CITIES) expect(c.instruments.length).toBeLessThanOrEqual(8);
  });
});
