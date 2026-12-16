import { describe, expect, it } from "vitest";
import { FIRM } from "~/content/firm";
import { BOARDS, CITIES, cityStatus, EXCHANGES, getCity, scheduleIn, scheduleOpen, utcOffset } from "./markets";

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

  it("shows the firm's eight cities in the original order, the Indian ones on the NSE", () => {
    expect(CITIES.map((c) => c.name)).toEqual(["New York", "London", "Dubai", "Singapore", "Mumbai", "Bengaluru", "Delhi", "Sydney"]);
    for (const id of ["mumbai", "bengaluru", "delhi"]) expect(city(id).exchange.short).toBe("NSE");
    expect(city("new-york").exchange.short).toBe("NYSE");
    expect(city("sydney").exchange.short).toBe("ASX");
  });

  it("opens the ASX at 10:00 Sydney time, in daylight saving", () => {
    // Wednesday 2026-12-09: Sydney is UTC+11, so 10:00 is 23:00 UTC the day before.
    expect(cityStatus(city("sydney"), new Date("2026-12-08T22:59:00Z")).market).toBe("closed");
    expect(cityStatus(city("sydney"), new Date("2026-12-08T23:00:00Z")).market).toBe("open");
    expect(cityStatus(city("sydney"), new Date("2026-12-09T05:00:00Z")).market).toBe("closed");
  });

  it("keeps US 23/5 office hours: Sunday 21:00 to Friday 20:00 New York time, paused 20:00 to 21:00", () => {
    const hours = FIRM.officeHours!;
    // December: New York is UTC-5.
    expect(scheduleOpen(hours, new Date("2026-12-14T01:59:00Z"))).toBe(false); // Sunday 20:59
    expect(scheduleOpen(hours, new Date("2026-12-14T02:00:00Z"))).toBe(true); // Sunday 21:00
    expect(scheduleOpen(hours, new Date("2026-12-16T17:00:00Z"))).toBe(true); // Wednesday 12:00
    expect(scheduleOpen(hours, new Date("2026-12-17T01:30:00Z"))).toBe(false); // Wednesday 20:30, the pause
    expect(scheduleOpen(hours, new Date("2026-12-17T02:00:00Z"))).toBe(true); // Wednesday 21:00
    expect(scheduleOpen(hours, new Date("2026-12-19T00:59:00Z"))).toBe(true); // Friday 19:59
    expect(scheduleOpen(hours, new Date("2026-12-19T01:00:00Z"))).toBe(false); // Friday 20:00
    expect(scheduleOpen(hours, new Date("2026-12-19T15:00:00Z"))).toBe(false); // Saturday
  });

  it("shows office hours in each city's local time, following daylight saving", () => {
    const hours = FIRM.officeHours!;
    const december = new Date("2026-12-16T12:00:00Z");
    const july = new Date("2026-07-15T12:00:00Z");
    expect(scheduleIn(hours, "America/New_York", december)).toEqual({ open: "21:00", close: "20:00" });
    expect(scheduleIn(hours, "Asia/Kolkata", december)).toEqual({ open: "07:30", close: "06:30" });
    expect(scheduleIn(hours, "Asia/Kolkata", july)).toEqual({ open: "06:30", close: "05:30" });
    expect(scheduleIn(hours, "Europe/London", december)).toEqual({ open: "02:00", close: "01:00" });
    expect(scheduleIn(hours, "Australia/Sydney", december)).toEqual({ open: "13:00", close: "12:00" });
    expect(utcOffset(december, "Asia/Kolkata")).toBe(330);
  });

  it("treats a daytime schedule as Monday to Friday only", () => {
    const hours = { timeZone: "Asia/Kolkata", open: "09:00", close: "21:00" };
    expect(scheduleOpen(hours, new Date("2026-12-09T04:30:00Z"))).toBe(true);
    expect(scheduleOpen(hours, new Date("2026-12-12T04:30:00Z"))).toBe(false);
    expect(scheduleOpen(hours, new Date("2026-12-09T16:00:00Z"))).toBe(false);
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

  it("gives every board the original six tiles, with unique symbols", () => {
    for (const b of Object.values(BOARDS)) {
      const symbols = b.instruments.map((i) => i.symbol);
      expect(symbols).toHaveLength(6);
      expect(new Set(symbols).size).toBe(symbols.length);
    }
  });
});
