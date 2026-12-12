/**
 * The markets shown on the home page: the main exchange's regular session and the instruments quoted for each.
 * Mumbai comes first because it is our headquarters; Bengaluru and Delhi trade on the same exchanges.
 *
 * Session times are the exchanges' regular continuous sessions in local time (checked December 2026):
 * NSE 09:15-15:30, SGX 09:00-12:00 and 13:00-17:00, DFM 10:00-15:00, LSE 08:00-16:30, NYSE 09:30-16:00.
 * Exchange holidays and auctions are not modelled.
 */

export type Window = { open: string; close: string };

export type City = {
  id: string;
  name: string;
  timeZone: string;
  exchange: { short: string; name: string; sessions: Window[] };
  /** Twelve Data symbols. US-listed ETFs and currency pairs, which the provider's free plan serves. */
  instruments: string[];
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export const CITIES: City[] = [
  {
    id: "mumbai",
    name: "Mumbai",
    timeZone: "Asia/Kolkata",
    exchange: { short: "NSE", name: "National Stock Exchange of India", sessions: [{ open: "09:15", close: "15:30" }] },
    instruments: ["INDA", "USD/INR"],
  },
  {
    id: "singapore",
    name: "Singapore",
    timeZone: "Asia/Singapore",
    exchange: {
      short: "SGX",
      name: "Singapore Exchange",
      sessions: [
        { open: "09:00", close: "12:00" },
        { open: "13:00", close: "17:00" },
      ],
    },
    instruments: ["EWS", "USD/SGD"],
  },
  {
    id: "dubai",
    name: "Dubai",
    timeZone: "Asia/Dubai",
    exchange: { short: "DFM", name: "Dubai Financial Market", sessions: [{ open: "10:00", close: "15:00" }] },
    instruments: ["UAE", "USD/AED"],
  },
  {
    id: "london",
    name: "London",
    timeZone: "Europe/London",
    exchange: { short: "LSE", name: "London Stock Exchange", sessions: [{ open: "08:00", close: "16:30" }] },
    instruments: ["EWU", "GBP/USD", "EUR/GBP"],
  },
  {
    id: "new-york",
    name: "New York",
    timeZone: "America/New_York",
    exchange: { short: "NYSE", name: "New York Stock Exchange", sessions: [{ open: "09:30", close: "16:00" }] },
    instruments: ["SPY", "QQQ", "DIA", "EUR/USD"],
  },
];

export const DEFAULT_CITY = CITIES[0];
export const getCity = (id: string | null | undefined) => CITIES.find((c) => c.id === id) ?? DEFAULT_CITY;

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Local weekday and minutes past midnight for an instant in a time zone. */
export function localClock(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === t)?.value ?? "";
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));
  return {
    weekday: get("weekday"),
    minutes: hour * 60 + minute,
    time: `${String(hour).padStart(2, "0")}:${get("minute")}:${get("second")}`,
  };
}

const within = (minutes: number, w: Window) => minutes >= toMinutes(w.open) && minutes < toMinutes(w.close);

export type MarketState = "open" | "break" | "closed";

export function cityStatus(city: City, date: Date) {
  const { weekday, minutes, time } = localClock(date, city.timeZone);
  const weekday_ = WEEKDAYS.includes(weekday);
  let market: MarketState = "closed";
  if (weekday_) {
    if (city.exchange.sessions.some((w) => within(minutes, w))) market = "open";
    else {
      const first = toMinutes(city.exchange.sessions[0].open);
      const last = toMinutes(city.exchange.sessions[city.exchange.sessions.length - 1].close);
      if (minutes >= first && minutes < last) market = "break";
    }
  }
  return { time, weekday, market };
}

export const formatWindows = (ws: Window[]) => ws.map((w) => `${w.open} to ${w.close}`).join(", ");
