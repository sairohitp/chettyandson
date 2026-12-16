import { describe, expect, it } from "vitest";
import nsei from "../server/__fixtures__/yahoo-chart-nsei.json";
import notFound from "../server/__fixtures__/yahoo-chart-not-found.json";
import { fromQuoteFile, parseChart, type QuoteFile } from "./quotes";

// The fixture's last price is from 16 December 2026; parse it as of shortly afterwards.
const asOf = 1797415864 * 1000;
const soon = asOf + 3600 * 1000;

describe("parseChart", () => {
  it("reads a Yahoo Finance chart response, measuring the change from the previous close", () => {
    const q = parseChart(nsei, "^NSEI", soon)!;
    expect(q).toMatchObject({ symbol: "^NSEI", name: "NIFTY 50", currency: "INR", price: 25666.7, decimals: 2, asOf });
    expect(q.change).toBeCloseTo(25666.7 - 25931.5, 6);
    expect(q.percentChange).toBeCloseTo(((25666.7 - 25931.5) / 25931.5) * 100, 6);
  });

  it("returns nothing for an unknown symbol rather than inventing a price", () => {
    expect(parseChart(notFound, "NOSUCHSYMBOLXYZ", soon)).toBeNull();
    expect(parseChart(null, "X", soon)).toBeNull();
  });

  it("rejects a missing price or previous close", () => {
    const body = structuredClone(nsei) as { chart: { result: { meta: Record<string, unknown> }[] } };
    body.chart.result[0].meta.chartPreviousClose = undefined;
    expect(parseChart(body, "^NSEI", soon)).toBeNull();
  });

  it("treats a price more than ten days old as missing", () => {
    expect(parseChart(nsei, "^NSEI", asOf + 11 * 24 * 3600 * 1000)).toBeNull();
  });
});

describe("fromQuoteFile", () => {
  const q = parseChart(nsei, "^NSEI", soon)!;
  const file: QuoteFile = { fetchedAt: soon, quotes: { "^NSEI": q } };

  it("picks one board's quotes and lists the rest as missing", () => {
    const r = fromQuoteFile(file, ["^NSEI", "^BSESN"]);
    expect(r.state).toBe("fresh");
    expect(r.quotes.map((x) => x.symbol)).toEqual(["^NSEI"]);
    expect(r.missing).toEqual(["^BSESN"]);
    expect(r.fetchedAt).toBe(soon);
  });

  it("is unavailable without a file or without any of the board's quotes", () => {
    expect(fromQuoteFile(null, ["^NSEI"]).state).toBe("unavailable");
    expect(fromQuoteFile(file, ["^AXJO"]).state).toBe("unavailable");
  });
});
