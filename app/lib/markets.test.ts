import { describe, expect, it } from "vitest";
import { BOARDS, CITIES, cityStatus, EXCHANGES, getCity, officeOpen } from "./markets";

const city = (id: string) => CITIES.find((c) => c.id === id)!;

describe("city status", () => {
  it("shows the Singapore lunch break", () => {
    // Wednesday 2026-12-09 12:30 in Singapore (UTC+8) is 04:30 UTC.
    expect(cityStatus(city("singapore"), new Date("2026-12-09T04:30:00Z")).market).toBe("break");
    expect(cityStatus(city("singapore"), new Date("2026-12-09T05:30:00Z")).market).toBe("open");
  });

  it("opens the NYSE at 09:30 New York time, including across daylight saving", () => {
    const nyse = { timeZone: EXCHANGES.nyse.timeZone, exchange: EXCHANGES.nyse };
    expect(cityStatus(nyse, new Date("2026-12-09T14:29:00Z")).market).toBe("closed");
    expect(cityStatus(nyse, new Date("2026-12-09T14:30:00Z")).market).toBe("open");
    // In July New York is UTC-4.
    expect(cityStatus(nyse, new Date("2026-07-08T13:30:00Z")).market).toBe("open");
    expect(cityStatus(nyse, new Date("2026-07-08T20:00:00Z")).market).toBe("closed");
  });

  it("opens London at 08:00 local time across British Summer Time", () => {
    expect(cityStatus(city("london"), new Date("2026-12-09T08:00:00Z")).market).toBe("open");
    expect(cityStatus(city("london"), new Date("2026-07-08T07:00:00Z")).market).toBe("open");
    expect(cityStatus(city("london"), new Date("2026-07-08T15:30:00Z")).market).toBe("closed");
  });

  it("shows the firm's six cities, the Indian ones on the NSE", () => {
    expect(CITIES.map((c) => c.name)).toEqual(["Mumbai", "Bengaluru", "Delhi", "Singapore", "Dubai", "London"]);
    for (const id of ["mumbai", "bengaluru", "delhi"]) expect(city(id).exchange.short).toBe("NSE");
  });

  it("checks office hours on weekdays only", () => {
    const hours = { open: "09:00", close: "21:00" };
    // Wednesday 2026-12-09 10:00 in Mumbai is 04:30 UTC; Saturday 2026-12-12 likewise.
    expect(officeOpen("Asia/Kolkata", hours, new Date("2026-12-09T04:30:00Z"))).toBe(true);
    expect(officeOpen("Asia/Kolkata", hours, new Date("2026-12-12T04:30:00Z"))).toBe(false);
    expect(officeOpen("Asia/Kolkata", hours, new Date("2026-12-09T16:00:00Z"))).toBe(false);
  });

  it("is closed at weekends", () => {
    const saturday = new Date("2026-12-12T15:00:00Z");
    for (const c of CITIES) {
      const s = cityStatus(c, saturday);
      if (s.weekday === "Sat" || s.weekday === "Sun") {
        expect(s.market).toBe("closed");
      }
    }
  });

  it("formats local time on a 24-hour clock", () => {
    expect(cityStatus(city("mumbai"), new Date("2026-12-09T00:00:00Z")).time).toBe("05:30:00");
  });

  it("falls back to Mumbai, the headquarters, for an unknown city", () => {
    expect(getCity("atlantis").id).toBe("mumbai");
    expect(getCity("london").id).toBe("london");
  });

  it("keeps each board within the provider's free-plan rate of 8 symbols per request, with unique symbols", () => {
    for (const b of Object.values(BOARDS)) {
      const symbols = b.instruments.map((i) => i.symbol);
      expect(symbols.length).toBeLessThanOrEqual(8);
      expect(new Set(symbols).size).toBe(symbols.length);
    }
  });
});
