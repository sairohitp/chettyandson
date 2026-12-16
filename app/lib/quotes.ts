/**
 * Quotes from Yahoo Finance's public chart endpoint, which needs no key. One request per symbol; the change is
 * measured against the previous session's close. Shared by the Cloudflare server and scripts/fetch_quotes.ts,
 * so this file has no imports.
 *
 * Yahoo's terms allow personal, non-commercial use; commercial use or redistribution needs its written permission.
 * See docs/launch-checklist.md.
 */

export type Quote = {
  symbol: string;
  name: string;
  currency: string | null;
  price: number;
  change: number;
  percentChange: number;
  /** Epoch milliseconds of the last trade or price. */
  asOf: number;
  /** Decimal places the provider uses for this instrument. */
  decimals: number;
};

export type MarketState = "fresh" | "stale" | "unavailable";

export type MarketResult = {
  state: MarketState;
  quotes: Quote[];
  /** Symbols the provider did not return. */
  missing: string[];
  /** Epoch milliseconds when the quotes were fetched from the provider, if any. */
  fetchedAt: number | null;
};

/** What scripts/fetch_quotes.ts writes to quotes.json for the static site. */
export type QuoteFile = { fetchedAt: number; quotes: Record<string, Quote> };

export const CHART_URL = "https://query1.finance.yahoo.com/v8/finance/chart/";

/** Prices older than this are treated as missing rather than shown as current. */
const MAX_AGE_MS = 10 * 24 * 3600 * 1000;

type Raw = Record<string, unknown>;
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : Number.NaN);
const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);

/** One chart response (interval=1d, range=1d) to a quote, or null if it has no usable price. */
export function parseChart(body: unknown, symbol: string, now = Date.now()): Quote | null {
  const result = (body as { chart?: { result?: unknown[] } } | null)?.chart?.result?.[0] as Raw | undefined;
  const meta = result?.meta as Raw | undefined;
  if (!meta) return null;
  const price = num(meta.regularMarketPrice);
  const previous = num(meta.chartPreviousClose);
  const seconds = num(meta.regularMarketTime);
  if (![price, previous, seconds].every(Number.isFinite) || previous === 0) return null;
  const asOf = seconds * 1000;
  if (now - asOf > MAX_AGE_MS) return null;
  const hint = num(meta.priceHint);
  return {
    symbol,
    name: str(meta.longName) ?? str(meta.shortName) ?? symbol,
    currency: str(meta.currency),
    price,
    change: price - previous,
    percentChange: ((price - previous) / previous) * 100,
    asOf,
    decimals: Number.isFinite(hint) ? Math.min(4, Math.max(2, hint)) : 2,
  };
}

/** Fetches each symbol in parallel. Symbols that fail are listed as missing; prices are never estimated. */
export async function fetchQuotes(symbols: string[], timeoutMs = 8000): Promise<{ quotes: Quote[]; missing: string[] }> {
  const results = await Promise.all(
    symbols.map(async (symbol) => {
      try {
        const res = await fetch(`${CHART_URL}${encodeURIComponent(symbol)}?interval=1d&range=1d`, {
          headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" },
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return parseChart(await res.json(), symbol);
      } catch (err) {
        console.error(`quote for ${symbol} failed`, err instanceof Error ? err.message : err);
        return null;
      }
    }),
  );
  const quotes: Quote[] = [];
  const missing: string[] = [];
  results.forEach((q, i) => (q ? quotes.push(q) : missing.push(symbols[i])));
  return { quotes, missing };
}

/** The quotes for one board out of a quotes.json file. The snapshot's note shows when they were fetched. */
export function fromQuoteFile(file: QuoteFile | null, symbols: string[]): MarketResult {
  const quotes = symbols.map((s) => file?.quotes?.[s]).filter((q): q is Quote => Boolean(q));
  const missing = symbols.filter((s) => !file?.quotes?.[s]);
  return { state: quotes.length ? "fresh" : "unavailable", quotes, missing, fetchedAt: file?.fetchedAt ?? null };
}
