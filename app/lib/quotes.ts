/** Parsing of Twelve Data /quote responses. Pure, so it can be tested against saved fixtures. */

export type Quote = {
  symbol: string;
  name: string;
  exchange: string;
  currency: string | null;
  price: number;
  change: number;
  percentChange: number;
  /** Epoch milliseconds of the provider's last quote. */
  asOf: number;
  marketOpen: boolean;
};

export type MarketState = "fresh" | "stale" | "unavailable" | "unconfigured";

export type MarketResult = {
  state: MarketState;
  quotes: Quote[];
  /** Symbols the provider did not return. */
  missing: string[];
  /** Epoch milliseconds when the quotes were fetched from the provider, if any. */
  fetchedAt: number | null;
};

type Raw = Record<string, unknown>;

const num = (v: unknown) => (typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : Number.NaN);
const isError = (v: unknown) => typeof v === "object" && v !== null && (v as Raw).status === "error";

function toQuote(raw: Raw): Quote | null {
  const price = num(raw.close);
  const change = num(raw.change);
  const percentChange = num(raw.percent_change);
  const seconds = num(raw.last_quote_at ?? raw.timestamp);
  if (![price, change, percentChange, seconds].every(Number.isFinite) || typeof raw.symbol !== "string") return null;
  return {
    symbol: raw.symbol,
    name: typeof raw.name === "string" && raw.name ? raw.name : raw.symbol,
    exchange: typeof raw.exchange === "string" ? raw.exchange : "",
    currency: typeof raw.currency === "string" ? raw.currency : null,
    price,
    change,
    percentChange,
    asOf: seconds * 1000,
    marketOpen: raw.is_market_open === true,
  };
}

/**
 * A request for several symbols returns an object keyed by symbol; a request for one returns the quote itself.
 * An error for the whole request, or for one symbol, has status "error". Quotes come back in the order asked.
 */
export function parseQuotes(body: unknown, symbols: string[]): { quotes: Quote[]; missing: string[]; error?: string } {
  if (typeof body !== "object" || body === null) return { quotes: [], missing: symbols, error: "Unexpected response" };
  if (isError(body)) return { quotes: [], missing: symbols, error: String((body as Raw).message ?? "Provider error") };
  const byKey = body as Raw;
  const single = symbols.length === 1 && typeof byKey.symbol === "string";
  const quotes: Quote[] = [];
  const missing: string[] = [];
  for (const s of symbols) {
    const entry = single ? byKey : byKey[s];
    const q = entry && !isError(entry) ? toQuote(entry as Raw) : null;
    if (q) quotes.push(q);
    else missing.push(s);
  }
  return { quotes, missing };
}

/** Number of decimals to show: currency pairs need more than shares. */
export const decimalsFor = (q: Pick<Quote, "symbol" | "price">) => (q.symbol.includes("/") ? (q.price >= 20 ? 3 : 4) : 2);
