import { Suspense, useEffect, useState } from "react";
import { Await, Link } from "react-router";
import { CITIES, cityStatus, type City } from "~/lib/markets";
import { decimalsFor, type MarketResult } from "~/lib/quotes";
import { formatNumber, formatPercent, formatSigned } from "~/lib/format";
import { STATIC_SITE } from "~/lib/target";
import { TextLink } from "./ui";

/** Current time, refreshed every 15 seconds after hydration. The server renders its own time first. */
function useNow(initial: number) {
  const [now, setNow] = useState(initial);
  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 15_000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

const MARKET_LABEL = { open: "Open", break: "Lunch break", closed: "Closed" } as const;

export function MarketBoard({ selected, initialNow, market }: { selected: City; initialNow: number; market: Promise<MarketResult> }) {
  const now = useNow(initialNow);
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted">Offices and exchanges, local time</h3>
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[26rem] border-collapse text-[0.9375rem]">
            <thead>
              <tr className="border-b border-ink/70 text-left">
                <th scope="col" className="py-2 pr-4 font-semibold">City</th>
                <th scope="col" className="py-2 pr-4 text-right font-semibold">Time</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Office</th>
                <th scope="col" className="py-2 font-semibold">Exchange</th>
              </tr>
            </thead>
            <tbody>
              {CITIES.map((c) => {
                const s = cityStatus(c, new Date(now));
                const isSelected = c.id === selected.id;
                return (
                  <tr key={c.id} className={`border-b border-rule ${isSelected ? "bg-wash" : ""}`}>
                    <th scope="row" className="py-2 pr-4 text-left font-normal">
                      <Link
                        to={c.id === CITIES[0].id ? "/" : `/?city=${c.id}`}
                        preventScrollReset
                        replace
                        aria-current={isSelected ? "true" : undefined}
                        className="inline-flex min-h-8 items-center text-accent hover:underline aria-[current]:font-semibold aria-[current]:text-ink aria-[current]:no-underline"
                      >
                        {c.name}
                      </Link>
                    </th>
                    <td className="py-2 pr-4 text-right tabular-nums">
                      <time suppressHydrationWarning>{s.weekday} {s.time.slice(0, 5)}</time>
                    </td>
                    <td className="py-2 pr-4" suppressHydrationWarning>
                      {s.officeOpen ? "Open" : <span className="text-muted">Closed</span>}
                    </td>
                    <td className="py-2" suppressHydrationWarning>
                      <span className="text-muted">{c.exchange.short} </span>
                      {s.market === "open" ? <span className="font-semibold text-up">{MARKET_LABEL.open}</span> : <span className="text-muted">{MARKET_LABEL[s.market]}</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">
          Regular sessions only; exchange holidays are not reflected. See <TextLink to="/reference/holidays">trading hours and holidays</TextLink>.
        </p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted">Market quotes for {selected.name}</h3>
        <Suspense fallback={<QuotesSkeleton count={selected.instruments.length} />}>
          <Await resolve={market} errorElement={<p className="text-muted">Quotes could not be loaded. Please try again later.</p>}>
            {(result) => <Quotes result={result} city={selected} />}
          </Await>
        </Suspense>
      </div>
    </div>
  );
}

function QuotesSkeleton({ count }: { count: number }) {
  return (
    <div aria-busy="true" aria-label="Loading quotes">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex justify-between border-b border-rule py-3">
          <span className="h-4 w-40 motion-safe:animate-pulse bg-wash" />
          <span className="h-4 w-24 motion-safe:animate-pulse bg-wash" />
        </div>
      ))}
      <p className="mt-3 text-sm text-muted">Loading quotes</p>
    </div>
  );
}

const fmtTime = (ms: number, timeZone: string) =>
  new Date(ms).toLocaleString("en-US", { timeZone, month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

function Quotes({ result, city }: { result: MarketResult; city: City }) {
  if (result.state === "unconfigured") {
    return (
      <p className="leading-relaxed text-muted">
        {STATIC_SITE
          ? "Live quotes need a server to fetch them, so they are not shown on this static copy of the site hosted on GitHub Pages."
          : "Live quotes are not configured on this deployment. Add a Twelve Data API key to enable them."}
      </p>
    );
  }
  if (result.state === "unavailable" || result.quotes.length === 0) {
    return <p className="leading-relaxed text-muted">Quotes are unavailable right now. We show prices only when the provider supplies them, so please try again later.</p>;
  }
  return (
    <div>
      {result.state === "stale" && result.fetchedAt && (
        <p role="status" className="mb-3 text-sm">
          New prices could not be fetched. Showing the last copy, from {fmtTime(result.fetchedAt, city.timeZone)} {city.name} time.
        </p>
      )}
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[24rem] border-collapse text-[0.9375rem]">
          <thead>
            <tr className="border-b border-ink/70">
              <th scope="col" className="py-2 pr-4 text-left font-semibold">Instrument</th>
              <th scope="col" className="py-2 pr-4 text-right font-semibold">Last</th>
              <th scope="col" className="py-2 text-right font-semibold">Change</th>
            </tr>
          </thead>
          <tbody>
            {result.quotes.map((q) => {
              const d = decimalsFor(q);
              const tone = q.change > 0 ? "text-up" : q.change < 0 ? "text-down" : "text-muted";
              return (
                <tr key={q.symbol} className="border-b border-rule align-top">
                  <th scope="row" className="py-2.5 pr-4 text-left font-normal">
                    <span className="font-semibold">{q.symbol}</span>
                    <span className="block text-sm text-muted">{q.name}</span>
                  </th>
                  <td className="py-2.5 pr-4 text-right tabular-nums">
                    {formatNumber(q.price, d)}
                    {q.currency && <span className="block text-sm text-muted">{q.currency}</span>}
                  </td>
                  <td className={`py-2.5 text-right tabular-nums ${tone}`}>
                    {formatSigned(q.change, d)}
                    <span className="block text-sm">{formatPercent(q.percentChange)}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {result.missing.length > 0 && <p className="mt-2 text-sm text-muted">Not available from the provider: {result.missing.join(", ")}.</p>}
      <p className="mt-3 text-sm text-muted">
        Source: Twelve Data. Prices may be delayed{result.fetchedAt ? `; fetched ${fmtTime(result.fetchedAt, city.timeZone)} ${city.name} time` : ""}. US-listed funds stand in for local indices. See{" "}
        <TextLink to="/legal/data-terms">data terms</TextLink>.
      </p>
    </div>
  );
}
