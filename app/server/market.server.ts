import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import type { Board } from "~/lib/markets";
import { parseQuotes, type MarketResult, type Quote } from "~/lib/quotes";
import { getDb } from "./db.server";
import { marketSnapshots } from "./schema";

const ENDPOINT = "https://api.twelvedata.com/quote";
const TIMEOUT_MS = 5000;

type Snapshot = { quotes: Quote[]; missing: string[] };

/**
 * Quotes for a board (the instruments one or more cities show). The cache row is keyed by the board's id. Serves the D1 copy while it is younger than MARKET_CACHE_SECONDS, otherwise asks the provider.
 * If the provider fails, the last good copy is served and marked stale. Prices are never estimated.
 */
export async function getMarket(board: Board, now = Date.now()): Promise<MarketResult> {
  const symbols = board.instruments.map((i) => i.symbol);
  const ttl = Number(env.MARKET_CACHE_SECONDS || 900) * 1000;
  const db = getDb();

  let cached: { payload: Snapshot; fetchedAt: number } | undefined;
  try {
    const row = await db.select().from(marketSnapshots).where(eq(marketSnapshots.city, board.id)).get();
    if (row) cached = { payload: row.payload as Snapshot, fetchedAt: row.fetchedAt };
  } catch (err) {
    console.error("market cache read failed", err);
  }

  if (cached && now - cached.fetchedAt < ttl) return { state: "fresh", ...cached.payload, fetchedAt: cached.fetchedAt };

  const fallback = (state: "unavailable" | "unconfigured"): MarketResult =>
    cached ? { state: "stale", ...cached.payload, fetchedAt: cached.fetchedAt } : { state, quotes: [], missing: symbols, fetchedAt: null };

  const key = env.TWELVE_DATA_API_KEY;
  if (!key) return fallback("unconfigured");

  try {
    const url = `${ENDPOINT}?symbol=${encodeURIComponent(symbols.join(","))}`;
    const res = await fetch(url, { headers: { Authorization: `apikey ${key}` }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = parseQuotes(await res.json(), symbols);
    if (parsed.quotes.length === 0) throw new Error(parsed.error ?? "No quotes returned");
    const payload: Snapshot = { quotes: parsed.quotes, missing: parsed.missing };
    try {
      await db
        .insert(marketSnapshots)
        .values({ city: board.id, payload, fetchedAt: now })
        .onConflictDoUpdate({ target: marketSnapshots.city, set: { payload, fetchedAt: now } });
    } catch (err) {
      console.error("market cache write failed", err);
    }
    return { state: "fresh", ...payload, fetchedAt: now };
  } catch (err) {
    console.error(`quotes for ${board.id} failed`, err);
    return fallback("unavailable");
  }
}
