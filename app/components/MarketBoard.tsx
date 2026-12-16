import { Suspense, useEffect, useState } from "react";
import { Await, Link } from "react-router";
import { FIRM } from "~/content/firm";
import { formatNumber, formatPercent, formatSigned } from "~/lib/format";
import { CITIES, cityStatus, DEFAULT_CITY, formatWindows, officeOpen, type City } from "~/lib/markets";
import { decimalsFor, type MarketResult, type Quote } from "~/lib/quotes";
import { STATIC_SITE } from "~/lib/target";
import { ContentSection, TextLink } from "./ui";

/** Current time, ticking every second after hydration, as the original clocks did. The server renders its own time first. */
function useNow(initial: number) {
  const [now, setNow] = useState(initial);
  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

/** The original grey box holding Global Operations and Market Snapshot. */
export function MarketBoard({ selected, initialNow, market }: { selected: City; initialNow: number; market: Promise<MarketResult> }) {
  return (
    <div id="markets" className="bg-gray-50/50 border border-gray-200 p-4 rounded-sm space-y-8">
      <GlobalOperations selected={selected} initialNow={initialNow} />
      <MarketSnapshot city={selected} market={market} />
    </div>
  );
}

function GlobalOperations({ selected, initialNow }: { selected: City; initialNow: number }) {
  const now = useNow(initialNow);
  return (
    <ContentSection title="Global Operations">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CITIES.map((c) => (
          <StatusCard key={c.id} city={c} now={now} isSelected={c.id === selected.id} />
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-4 text-right">
        All hours are displayed in local time. Market hours reflect the regular trading session of the primary exchange; exchange holidays are not reflected. See{" "}
        <TextLink to="/trading-hours">trading hours</TextLink>.
      </p>
    </ContentSection>
  );
}

const DOT = { green: "bg-green-500", yellow: "bg-yellow-500", red: "bg-red-500" } as const;

function StatusCard({ city, now, isSelected }: { city: City; now: number; isSelected: boolean }) {
  const date = new Date(now);
  const s = cityStatus(city, date);
  const marketOpen = s.market === "open";
  const hours = FIRM.officeHours;
  const office = hours ? officeOpen(city.timeZone, hours, date) : null;

  // As in the original: green when everything shown is open, yellow when part of it is, red when none is.
  const states = office === null ? [marketOpen] : [office, marketOpen];
  const overall = states.every(Boolean) ? "green" : states.some(Boolean) || s.market === "break" ? "yellow" : "red";

  const selectionClasses = isSelected ? "border-blue-900 ring-2 ring-blue-900/50 shadow-lg" : "border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300";

  return (
    <Link
      to={city.id === DEFAULT_CITY.id ? "/#markets" : `/?city=${city.id}#markets`}
      preventScrollReset
      replace
      aria-current={isSelected ? "true" : undefined}
      aria-label={`${city.name}: show market snapshot`}
      className={`p-4 bg-white border rounded-sm flex flex-col text-left w-full transition-all duration-200 ${selectionClasses}`}
    >
      <div className="flex items-center justify-center gap-2 pb-2 border-b border-gray-200">
        <div className={`w-3 h-3 rounded-full ${DOT[overall]}`} suppressHydrationWarning></div>
        <h4 className="font-bold text-lg">{city.name}</h4>
      </div>
      <div className="text-center">
        <p className="text-2xl font-mono mt-3">
          <time suppressHydrationWarning>{s.time}</time>
        </p>
      </div>
      <div className="mt-2 flex-grow flex flex-col justify-center">
        {hours && office !== null && <StatusRow title="Office Hours" timeRange={`${hours.open} - ${hours.close}`} isOpen={office} />}
        <StatusRow title={`Market Hours (${city.exchange.short})`} timeRange={formatWindows(city.exchange.sessions, " - ")} isOpen={marketOpen} />
      </div>
    </Link>
  );
}

function StatusRow({ title, timeRange, isOpen }: { title: string; timeRange: string; isOpen: boolean }) {
  return (
    <div className="flex items-center justify-between text-base py-2 border-b border-gray-100 last:border-b-0">
      <div>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="text-sm text-gray-500 font-mono">{timeRange}</p>
      </div>
      <div className="flex items-center gap-2" suppressHydrationWarning>
        <div className={`w-2.5 h-2.5 rounded-full ${isOpen ? "bg-green-500" : "bg-red-500"}`}></div>
        <span className={`font-semibold ${isOpen ? "text-green-700" : "text-red-700"}`}>{isOpen ? "Open" : "Closed"}</span>
      </div>
    </div>
  );
}

const fmtTime = (ms: number, timeZone: string) =>
  new Date(ms).toLocaleString("en-GB", { timeZone, day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

function MarketSnapshot({ city, market }: { city: City; market: Promise<MarketResult> }) {
  return (
    <ContentSection title={`Market Snapshot: ${city.name}`}>
      <Suspense fallback={<Tiles city={city} placeholder="loading" />}>
        <Await resolve={market} errorElement={<Tiles city={city} placeholder="unavailable" />}>
          {(result) => <Snapshot result={result} city={city} />}
        </Await>
      </Suspense>
    </ContentSection>
  );
}

function Snapshot({ result, city }: { result: MarketResult; city: City }) {
  if (result.state === "unconfigured") return <Tiles city={city} placeholder="unconfigured" />;
  if (result.state === "unavailable" || result.quotes.length === 0) return <Tiles city={city} placeholder="unavailable" />;
  const bySymbol = new Map(result.quotes.map((q) => [q.symbol, q]));
  return (
    <>
      <Grid>
        {city.board.instruments.map((i) => (
          <Tile key={i.symbol} label={i.label} quote={bySymbol.get(i.symbol)} />
        ))}
      </Grid>
      <p className="text-xs text-gray-500 mt-4 text-right">
        {result.state === "stale" && "New prices could not be fetched, so the last copy is shown. "}
        Source: Twelve Data{result.fetchedAt ? `, as of ${fmtTime(result.fetchedAt, city.timeZone)} ${city.name} time` : ""}. For informational purposes only. Market data may be delayed. US-listed
        funds stand in for local indices. See <TextLink to="/legal/market-data">market data terms</TextLink>.
      </p>
    </>
  );
}

const PLACEHOLDER_NOTE = {
  loading: "Loading quotes.",
  unavailable: "Quotes are unavailable right now. Prices are shown only when the provider supplies them; please try again later.",
  unconfigured: STATIC_SITE
    ? "Live quotes need a server to fetch them, so they are not shown on this static copy of the site."
    : "Live quotes are not configured on this deployment. Add a Twelve Data API key to enable them.",
} as const;

/** The tiles with their labels but no prices, so the layout holds while quotes are missing. */
function Tiles({ city, placeholder }: { city: City; placeholder: keyof typeof PLACEHOLDER_NOTE }) {
  return (
    <>
      <Grid busy={placeholder === "loading"}>
        {city.board.instruments.map((i) => (
          <Tile key={i.symbol} label={i.label} loading={placeholder === "loading"} />
        ))}
      </Grid>
      <p className="text-xs text-gray-500 mt-4 text-right">{PLACEHOLDER_NOTE[placeholder]}</p>
    </>
  );
}

function Grid({ children, busy = false }: { children: React.ReactNode; busy?: boolean }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" aria-busy={busy || undefined}>
      {children}
    </div>
  );
}

function Tile({ label, quote, loading = false }: { label: string; quote?: Quote; loading?: boolean }) {
  const d = quote ? decimalsFor(quote) : 2;
  const tone = !quote ? "text-gray-500" : quote.change > 0 ? "text-green-700" : quote.change < 0 ? "text-red-700" : "text-gray-500";
  return (
    <div className="p-4 border border-gray-200 bg-white text-center rounded-sm shadow-sm">
      <h4 className="font-semibold text-gray-800 text-sm truncate" title={quote?.name ?? label}>
        {label}
      </h4>
      {quote ? (
        <>
          <p className="text-xl font-mono mt-2">{formatNumber(quote.price, d)}</p>
          <div className={`mt-1 text-sm font-semibold ${tone}`}>
            <span>{formatSigned(quote.change, d)}</span>
            <span className="ml-2">({formatPercent(quote.percentChange)})</span>
          </div>
        </>
      ) : loading ? (
        <>
          <p className="mt-2 h-7 mx-auto w-3/4 bg-gray-100 motion-safe:animate-pulse" aria-hidden="true"></p>
          <p className="mt-1 h-5 mx-auto w-1/2 bg-gray-100 motion-safe:animate-pulse" aria-hidden="true"></p>
        </>
      ) : (
        <>
          <p className="text-xl font-mono mt-2 text-gray-400">n/a</p>
          <p className="mt-1 text-sm text-gray-500">Not available</p>
        </>
      )}
    </div>
  );
}
