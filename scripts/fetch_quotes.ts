/**
 * Writes quotes.json for the static GitHub Pages site: the latest Yahoo Finance quote for every instrument on the
 * home page's Market Snapshot. The static site has no server, so its browser code reads this file instead.
 *
 * Usage: node --experimental-strip-types scripts/fetch_quotes.ts <output file>
 * Run by scripts/build_pages.sh, and every 30 minutes from Sunday to Friday by .github/workflows/quotes.yml.
 *
 * A symbol that fails keeps its previous quote if that is under ten days old. When nothing has changed the file is
 * left as it is, so the workflow commits only new prices. Exits with an error if no quote at all could be fetched.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { ALL_BOARDS } from "../app/lib/markets.ts";
import { fetchQuotes } from "../app/lib/quotes.ts";
import type { Quote, QuoteFile } from "../app/lib/quotes.ts";

const out = process.argv[2];
if (!out) {
  console.error("Usage: node --experimental-strip-types scripts/fetch_quotes.ts <output file>");
  process.exit(2);
}

const MAX_AGE_MS = 10 * 24 * 3600 * 1000;
const symbols = [...new Set(ALL_BOARDS.flatMap((b) => b.instruments.map((i) => i.symbol)))];

let previous: QuoteFile | null = null;
if (existsSync(out)) {
  try {
    previous = JSON.parse(readFileSync(out, "utf8")) as QuoteFile;
  } catch {
    previous = null;
  }
}

const { quotes, missing } = await fetchQuotes(symbols);
if (quotes.length === 0) {
  console.error("No quotes could be fetched; quotes.json is unchanged.");
  process.exit(1);
}

const now = Date.now();
const merged: Record<string, Quote> = {};
for (const q of quotes) merged[q.symbol] = q;
for (const s of missing) {
  const old = previous?.quotes?.[s];
  if (old && now - old.asOf < MAX_AGE_MS) merged[s] = old;
}

const ordered = Object.fromEntries(symbols.filter((s) => merged[s]).map((s) => [s, merged[s]]));
if (previous && JSON.stringify(previous.quotes) === JSON.stringify(ordered)) {
  console.log(`No price has changed since ${new Date(previous.fetchedAt).toISOString()}; ${out} is unchanged.`);
} else {
  const file: QuoteFile = { fetchedAt: now, quotes: ordered };
  writeFileSync(out, `${JSON.stringify(file)}\n`);
  console.log(`Wrote ${Object.keys(ordered).length} of ${symbols.length} quotes to ${out}.`);
}
if (missing.length) console.log(`Not returned this time: ${missing.join(", ")}`);
