import { describe, expect, it } from "vitest";
import batch from "../server/__fixtures__/twelvedata-quote-batch.json";
import failure from "../server/__fixtures__/twelvedata-quote-error.json";
import { decimalsFor, parseQuotes } from "./quotes";

describe("parseQuotes", () => {
  it("reads a batch response keyed by symbol, in the order asked", () => {
    const { quotes, missing } = parseQuotes(batch, ["EUR/USD", "AAPL"]);
    expect(missing).toEqual([]);
    expect(quotes.map((q) => q.symbol)).toEqual(["EUR/USD", "AAPL"]);
    const aapl = quotes[1];
    expect(aapl).toMatchObject({ name: "Apple Inc.", currency: "USD", price: 338.64999, change: -2.78, marketOpen: false });
    expect(aapl.asOf).toBe(1797022740 * 1000);
    expect(quotes[0].currency).toBeNull();
  });

  it("reads a single-symbol response, which is not keyed", () => {
    const { quotes } = parseQuotes((batch as Record<string, unknown>).AAPL, ["AAPL"]);
    expect(quotes).toHaveLength(1);
  });

  it("reports a whole-request error without inventing prices", () => {
    const result = parseQuotes(failure, ["SPY", "QQQ"]);
    expect(result.quotes).toEqual([]);
    expect(result.missing).toEqual(["SPY", "QQQ"]);
    expect(result.error).toMatch(/demo/);
  });

  it("marks individual symbols that failed or are absent as missing", () => {
    const body = { ...batch, SPY: failure };
    const { quotes, missing } = parseQuotes(body, ["AAPL", "SPY", "DIA"]);
    expect(quotes.map((q) => q.symbol)).toEqual(["AAPL"]);
    expect(missing).toEqual(["SPY", "DIA"]);
  });

  it("rejects entries with non-numeric prices", () => {
    const { missing } = parseQuotes({ AAPL: { ...(batch as Record<string, object>).AAPL, close: "n/a" } }, ["AAPL"]);
    expect(missing).toEqual(["AAPL"]);
  });

  it("shows more decimals for currency pairs", () => {
    expect(decimalsFor({ symbol: "EUR/USD", price: 1.07 })).toBe(4);
    expect(decimalsFor({ symbol: "USD/INR", price: 88.1 })).toBe(3);
    expect(decimalsFor({ symbol: "SPY", price: 600 })).toBe(2);
  });
});
