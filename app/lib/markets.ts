/**
 * The home page's Global Operations cards: the firm's cities, the main exchange each one trades on, and the
 * instruments quoted when a city is selected. Mumbai comes first because it is our headquarters; Bengaluru and
 * Delhi trade on the same national exchange, so the three Indian cities share one exchange and one quote board.
 *
 * Session times are the exchanges' regular continuous sessions in local time (checked December 2026):
 * NSE 09:15-15:30, SGX 09:00-12:00 and 13:00-17:00, DFM 10:00-15:00, LSE 08:00-16:30, NYSE 09:30-16:00.
 * Exchange holidays and auctions are not modelled.
 */

export type Window = { open: string; close: string };

export type Exchange = { short: string; name: string; city: string; timeZone: string; sessions: Window[] };

/** A Twelve Data symbol and the short label shown on its tile. */
export type Instrument = { symbol: string; label: string };

/** One set of quotes, cached once however many cities show it. */
export type Board = { id: string; instruments: Instrument[] };

export type City = {
  id: string;
  name: string;
  timeZone: string;
  exchange: Exchange;
  board: Board;
};

export const EXCHANGES = {
  nse: { short: "NSE", name: "National Stock Exchange of India", city: "Mumbai", timeZone: "Asia/Kolkata", sessions: [{ open: "09:15", close: "15:30" }] },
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
  dfm: { short: "DFM", name: "Dubai Financial Market", city: "Dubai", timeZone: "Asia/Dubai", sessions: [{ open: "10:00", close: "15:00" }] },
  lse: { short: "LSE", name: "London Stock Exchange", city: "London", timeZone: "Europe/London", sessions: [{ open: "08:00", close: "16:30" }] },
  nyse: { short: "NYSE", name: "New York Stock Exchange", city: "New York", timeZone: "America/New_York", sessions: [{ open: "09:30", close: "16:00" }] },
} satisfies Record<string, Exchange>;

/**
 * US-listed funds and currency pairs, which the provider's entry plan serves; they stand in for local indices,
 * whose real-time data needs exchange licences. Each fund's label names the index it tracks.
 */
export const BOARDS = {
  india: {
    id: "india",
    instruments: [
      { symbol: "INDA", label: "MSCI India (INDA)" },
      { symbol: "EPI", label: "India Earnings (EPI)" },
      { symbol: "SMIN", label: "MSCI India Small Cap (SMIN)" },
      { symbol: "USD/INR", label: "USD/INR" },
      { symbol: "EUR/INR", label: "EUR/INR" },
      { symbol: "GBP/INR", label: "GBP/INR" },
    ],
  },
  singapore: {
    id: "singapore",
    instruments: [
      { symbol: "EWS", label: "MSCI Singapore (EWS)" },
      { symbol: "AAXJ", label: "MSCI Asia ex Japan (AAXJ)" },
      { symbol: "EWH", label: "MSCI Hong Kong (EWH)" },
      { symbol: "USD/SGD", label: "USD/SGD" },
      { symbol: "SGD/INR", label: "SGD/INR" },
      { symbol: "USD/JPY", label: "USD/JPY" },
    ],
  },
  dubai: {
    id: "dubai",
    instruments: [
      { symbol: "UAE", label: "MSCI UAE (UAE)" },
      { symbol: "KSA", label: "MSCI Saudi Arabia (KSA)" },
      { symbol: "QAT", label: "MSCI Qatar (QAT)" },
      { symbol: "BNO", label: "Brent Crude (BNO)" },
      { symbol: "USD/AED", label: "USD/AED" },
      { symbol: "AED/INR", label: "AED/INR" },
    ],
  },
  london: {
    id: "london",
    instruments: [
      { symbol: "EWU", label: "MSCI United Kingdom (EWU)" },
      { symbol: "EZU", label: "MSCI Eurozone (EZU)" },
      { symbol: "VGK", label: "FTSE Europe (VGK)" },
      { symbol: "GBP/USD", label: "GBP/USD" },
      { symbol: "EUR/GBP", label: "EUR/GBP" },
      { symbol: "GBP/INR", label: "GBP/INR" },
    ],
  },
} satisfies Record<string, Board>;

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export const CITIES: City[] = [
  { id: "mumbai", name: "Mumbai", timeZone: "Asia/Kolkata", exchange: EXCHANGES.nse, board: BOARDS.india },
  { id: "bengaluru", name: "Bengaluru", timeZone: "Asia/Kolkata", exchange: EXCHANGES.nse, board: BOARDS.india },
  { id: "delhi", name: "Delhi", timeZone: "Asia/Kolkata", exchange: EXCHANGES.nse, board: BOARDS.india },
  { id: "singapore", name: "Singapore", timeZone: "Asia/Singapore", exchange: EXCHANGES.sgx, board: BOARDS.singapore },
  { id: "dubai", name: "Dubai", timeZone: "Asia/Dubai", exchange: EXCHANGES.dfm, board: BOARDS.dubai },
  { id: "london", name: "London", timeZone: "Europe/London", exchange: EXCHANGES.lse, board: BOARDS.london },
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

export function cityStatus(city: Pick<City, "timeZone" | "exchange">, date: Date) {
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

export const formatWindows = (ws: Window[], joiner = " to ") => ws.map((w) => `${w.open}${joiner}${w.close}`).join(", ");

/** Whether the firm's office is open: Monday to Friday within the given local hours. */
export function officeOpen(timeZone: string, hours: Window, date: Date) {
  const { weekday, minutes } = localClock(date, timeZone);
  return WEEKDAYS.includes(weekday) && within(minutes, hours);
}
