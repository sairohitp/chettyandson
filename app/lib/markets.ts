/**
 * The home page's Global Operations cards: the firm's cities, the main exchange each one trades on, the firm's
 * office hours in each city's local time, and the instruments quoted when a city is selected. The order follows
 * the original design (New York, London, Dubai, Singapore, Mumbai, Sydney), with Bengaluru and Delhi after Mumbai.
 * The three Indian cities trade on the same national exchange, so they share one exchange and one quote board.
 *
 * Session times are the exchanges' regular continuous sessions in local time (checked December 2026):
 * NYSE 09:30-16:00, LSE 08:00-16:30, DFM 10:00-15:00, SGX 09:00-12:00 and 13:00-17:00, NSE 09:15-15:30,
 * ASX 10:00-16:00. Exchange holidays and auctions are not modelled.
 *
 * This file has no imports, so scripts/fetch_quotes.ts can load it with Node directly.
 */

export type Window = { open: string; close: string };

export type Exchange = { short: string; name: string; city: string; timeZone: string; sessions: Window[] };

/**
 * A Yahoo Finance symbol and the label shown on its tile, as in the original design. Where no free feed exists for
 * the original instrument, the closest listed stand-in is used and its label says so. A yield is shown as a percentage.
 */
export type Instrument = { symbol: string; label: string; unit?: "percent" };

/** One set of quotes, cached once however many cities show it. */
export type Board = { id: string; instruments: Instrument[] };

export type City = {
  id: string;
  name: string;
  timeZone: string;
  exchange: Exchange;
  board: Board;
};

/**
 * A trading-day schedule in one time zone. When open is later than close, each day's session opens the evening
 * before: open 21:00 and close 20:00 means Sunday 21:00 to Monday 20:00, and so on to Friday 20:00.
 */
export type Schedule = { timeZone: string; open: string; close: string };

export const EXCHANGES = {
  nyse: { short: "NYSE", name: "New York Stock Exchange", city: "New York", timeZone: "America/New_York", sessions: [{ open: "09:30", close: "16:00" }] },
  lse: { short: "LSE", name: "London Stock Exchange", city: "London", timeZone: "Europe/London", sessions: [{ open: "08:00", close: "16:30" }] },
  dfm: { short: "DFM", name: "Dubai Financial Market", city: "Dubai", timeZone: "Asia/Dubai", sessions: [{ open: "10:00", close: "15:00" }] },
  sgx: {
    short: "SGX",
    name: "Singapore Exchange",
    city: "Singapore",
    timeZone: "Asia/Singapore",
    sessions: [
      { open: "09:00", close: "12:00" },
      { open: "13:00", close: "17:00" },
    ],
  },
  nse: { short: "NSE", name: "National Stock Exchange of India", city: "Mumbai", timeZone: "Asia/Kolkata", sessions: [{ open: "09:15", close: "15:30" }] },
  asx: { short: "ASX", name: "Australian Securities Exchange", city: "Sydney", timeZone: "Australia/Sydney", sessions: [{ open: "10:00", close: "16:00" }] },
} satisfies Record<string, Exchange>;

/** The original design's six tiles per city, on free Yahoo Finance symbols (checked December 2026). */
export const BOARDS = {
  newYork: {
    id: "new-york",
    instruments: [
      { symbol: "^GSPC", label: "S&P 500" },
      { symbol: "^DJI", label: "Dow Jones" },
      { symbol: "^IXIC", label: "Nasdaq" },
      { symbol: "GC=F", label: "Gold (USD/oz)" },
      { symbol: "CL=F", label: "Crude Oil (WTI)" },
      { symbol: "^TNX", label: "10-Yr Treasury", unit: "percent" },
    ],
  },
  london: {
    id: "london",
    instruments: [
      { symbol: "^FTSE", label: "FTSE 100" },
      { symbol: "^FTMC", label: "FTSE 250" },
      { symbol: "GBPUSD=X", label: "GBP/USD" },
      { symbol: "EURGBP=X", label: "EUR/GBP" },
      { symbol: "BZ=F", label: "Brent Crude" },
      { symbol: "IGLT.L", label: "UK Gilts ETF (IGLT)" },
    ],
  },
  dubai: {
    id: "dubai",
    instruments: [
      { symbol: "DFMGI.AE", label: "DFM General" },
      { symbol: "FADGI.FGI", label: "ADX General" },
      { symbol: "^TASI.SR", label: "Tadawul (TASI)" },
      { symbol: "EMAAR.AE", label: "Emaar Prop." },
      { symbol: "EMIRATESNBD.AE", label: "Emirates NBD" },
      { symbol: "AED=X", label: "USD/AED" },
    ],
  },
  singapore: {
    id: "singapore",
    instruments: [
      { symbol: "^STI", label: "Straits Times (STI)" },
      { symbol: "EWS", label: "MSCI Singapore" },
      { symbol: "SGD=X", label: "USD/SGD" },
      { symbol: "CNHSGD=X", label: "CNH/SGD" },
      { symbol: "A35.SI", label: "SG Bond ETF (A35)" },
      { symbol: "HG=F", label: "Copper (USD/lb)" },
    ],
  },
  india: {
    id: "india",
    instruments: [
      { symbol: "^NSEI", label: "NIFTY 50" },
      { symbol: "^BSESN", label: "SENSEX" },
      { symbol: "^NSEBANK", label: "NIFTY Bank" },
      { symbol: "^CNXIT", label: "NIFTY IT" },
      { symbol: "INR=X", label: "USD/INR" },
      { symbol: "LTGILTBEES.NS", label: "India Gilt ETF (LTGILTBEES)" },
    ],
  },
  sydney: {
    id: "sydney",
    instruments: [
      { symbol: "^AXJO", label: "ASX 200" },
      { symbol: "^AORD", label: "All Ordinaries" },
      { symbol: "AUDUSD=X", label: "AUD/USD" },
      { symbol: "NZDAUD=X", label: "NZD/AUD" },
      { symbol: "VGB.AX", label: "Aus Bond ETF (VGB)" },
      { symbol: "BHP.AX", label: "BHP Group" },
    ],
  },
} satisfies Record<string, Board>;

export const CITIES: City[] = [
  { id: "new-york", name: "New York", timeZone: "America/New_York", exchange: EXCHANGES.nyse, board: BOARDS.newYork },
  { id: "london", name: "London", timeZone: "Europe/London", exchange: EXCHANGES.lse, board: BOARDS.london },
  { id: "dubai", name: "Dubai", timeZone: "Asia/Dubai", exchange: EXCHANGES.dfm, board: BOARDS.dubai },
  { id: "singapore", name: "Singapore", timeZone: "Asia/Singapore", exchange: EXCHANGES.sgx, board: BOARDS.singapore },
  { id: "mumbai", name: "Mumbai", timeZone: "Asia/Kolkata", exchange: EXCHANGES.nse, board: BOARDS.india },
  { id: "bengaluru", name: "Bengaluru", timeZone: "Asia/Kolkata", exchange: EXCHANGES.nse, board: BOARDS.india },
  { id: "delhi", name: "Delhi", timeZone: "Asia/Kolkata", exchange: EXCHANGES.nse, board: BOARDS.india },
  { id: "sydney", name: "Sydney", timeZone: "Australia/Sydney", exchange: EXCHANGES.asx, board: BOARDS.sydney },
];

/** Every board once, for fetching quotes ahead of time. */
export const ALL_BOARDS: Board[] = Object.values(BOARDS);

/** Mumbai, our headquarters, is selected when no city is chosen. */
export const DEFAULT_CITY = CITIES.find((c) => c.id === "mumbai")!;
export const getCity = (id: string | null | undefined) => CITIES.find((c) => c.id === id) ?? DEFAULT_CITY;

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const toHHMM = (minutes: number) => {
  const m = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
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

/** Offset from UTC in minutes for a time zone at an instant, daylight saving included. */
export function utcOffset(date: Date, timeZone: string) {
  const name = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "longOffset" }).formatToParts(date).find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const m = /GMT([+-])(\d{2}):(\d{2})/.exec(name);
  return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
}

const within = (minutes: number, w: Window) => minutes >= toMinutes(w.open) && minutes < toMinutes(w.close);

export type MarketState = "open" | "break" | "closed";

export function cityStatus(city: Pick<City, "timeZone" | "exchange">, date: Date) {
  const { weekday, minutes, time } = localClock(date, city.timeZone);
  let market: MarketState = "closed";
  if (WEEKDAYS.includes(weekday)) {
    if (city.exchange.sessions.some((w) => within(minutes, w))) market = "open";
    else {
      const first = toMinutes(city.exchange.sessions[0].open);
      const last = toMinutes(city.exchange.sessions[city.exchange.sessions.length - 1].close);
      if (minutes >= first && minutes < last) market = "break";
    }
  }
  return { time, weekday, market };
}

export const formatWindows = (ws: Window[], joiner = " to ") => ws.map((w) => `${w.open}${joiner}${w.close}`).join(", ");

/**
 * Whether a schedule is open at an instant, Monday to Friday trading days. An overnight schedule (open later than
 * close) is open from its opening time on the evening before each trading day until its closing time on that day.
 */
export function scheduleOpen(schedule: Schedule, date: Date) {
  const { weekday, minutes } = localClock(date, schedule.timeZone);
  const open = toMinutes(schedule.open);
  const close = toMinutes(schedule.close);
  if (open < close) return WEEKDAYS.includes(weekday) && minutes >= open && minutes < close;
  const tomorrow = DAYS[(DAYS.indexOf(weekday) + 1) % 7];
  return (WEEKDAYS.includes(weekday) && minutes < close) || (WEEKDAYS.includes(tomorrow) && minutes >= open);
}

/** A schedule's opening and closing times converted to another time zone's clock at an instant. */
export function scheduleIn(schedule: Schedule, timeZone: string, date: Date): Window {
  const shift = utcOffset(date, timeZone) - utcOffset(date, schedule.timeZone);
  return { open: toHHMM(toMinutes(schedule.open) + shift), close: toHHMM(toMinutes(schedule.close) + shift) };
}
