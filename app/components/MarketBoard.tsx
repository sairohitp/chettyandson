import { Suspense, useEffect, useState } from "react";
import { Await, Link } from "react-router";
import { FIRM } from "~/content/firm";
import { formatNumber, formatPercent, formatSigned } from "~/lib/format";
import { CITIES, cityStatus, DEFAULT_CITY, formatWindows, scheduleIn, scheduleOpen, type City, type Instrument } from "~/lib/markets";
import { fromQuoteFile, type MarketResult, type Quote, type QuoteFile } from "~/lib/quotes";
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

/** The original grey box holding Global Operations and Market Snapshot. The static site passes no market promise. */
export function MarketBoard({ selected, initialNow, market }: { selected: City; initialNow: number; market: Promise<MarketResult> | null }) {
  return (
    <div id="markets" className="cert guilloche p-5 space-y-8">
      <GlobalOperations selected={selected} initialNow={initialNow} />
      <MarketSnapshot city={selected} market={market} />
    </div>
  );
}

function GlobalOperations({ selected, initialNow }: { selected: City; initialNow: number }) {
  const now = useNow(initialNow);
  return (
    <ContentSection title="Global Operations">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {CITIES.map((c) => (
          <StatusCard key={c.id} city={c} now={now} isSelected={c.id === selected.id} />
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-4 text-right">
        All hours are displayed in local time. Office hours follow the US 23/5 trading day, 21:00 New York time on Sunday to 20:00 on Friday with a one-hour pause at
        20:00. Market hours reflect the regular trading session of the primary exchange; exchange holidays are not reflected. See{" "}
        <TextLink to="/trading-hours">trading hours</TextLink>.
      </p>
    </ContentSection>
  );
}

/** Black and white only: a solid dot when open, a half-filled dot when partly open, a ring when closed. */
const DOT = { green: "bg-black border border-black", yellow: "border border-black bg-[linear-gradient(90deg,#111_50%,#fff_50%)]", red: "border border-black bg-white" } as const;

function StatusCard({ city, now, isSelected }: { city: City; now: number; isSelected: boolean }) {
  const date = new Date(now);
  const s = cityStatus(city, date);
  const marketOpen = s.market === "open";
  const schedule = FIRM.officeHours;
  const office = schedule ? scheduleOpen(schedule, date) : null;
  const officeLocal = schedule ? scheduleIn(schedule, city.timeZone, date) : null;

  // As in the original: one state when everything shown is open, one when part of it is, one when none is.
  const states = office === null ? [marketOpen] : [office, marketOpen];
  const overall = states.every(Boolean) ? "green" : states.some(Boolean) || s.market === "break" ? "yellow" : "red";

  const selectionClasses = isSelected ? "border-black ring-2 ring-black shadow-lg" : "border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300";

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
        {officeLocal && office !== null && <StatusRow title="Office Hours" timeRange={`${officeLocal.open} - ${officeLocal.close}`} isOpen={office} />}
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
        <p className="text-sm text-gray-500 font-mono" suppressHydrationWarning>
          {timeRange}
        </p>
      </div>
      <div className="flex items-center gap-2" suppressHydrationWarning>
        <div className={`w-2.5 h-2.5 rounded-full border border-black ${isOpen ? "bg-black" : "bg-white"}`}></div>
        <span className={`font-semibold ${isOpen ? "text-gray-900" : "text-gray-500"}`}>{isOpen ? "Open" : "Closed"}</span>
      </div>
    </div>
  );
}

const fmtTime = (ms: number, timeZone: string) =>
  new Date(ms).toLocaleString("en-GB", { timeZone, day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

function MarketSnapshot({ city, market }: { city: City; market: Promise<MarketResult> | null }) {
  return (
    <ContentSection title={`Market Snapshot: ${city.name}`}>
      {market ? (
        <Suspense fallback={<Tiles city={city} placeholder="loading" />}>
          <Await resolve={market} errorElement={<Tiles city={city} placeholder="unavailable" />}>
            {(result) => <Snapshot result={result} city={city} />}
          </Await>
        </Suspense>
      ) : (
        <StaticSnapshot city={city} />
      )}
    </ContentSection>
  );
}

/** The static site has no server: it reads quotes.json, which a scheduled GitHub workflow refreshes. Read once per visit. */
let quoteFile: Promise<QuoteFile | null> | null = null;
const loadQuoteFile = () =>
  (quoteFile ??= fetch(`${import.meta.env.BASE_URL}quotes.json`, { cache: "no-cache" })
    .then((r) => (r.ok ? (r.json() as Promise<QuoteFile>) : null))
    .catch(() => null));

function StaticSnapshot({ city }: { city: City }) {
  const [file, setFile] = useState<QuoteFile | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    loadQuoteFile().then((f) => live && setFile(f));
    return () => {
      live = false;
    };
  }, []);
  if (file === undefined) return <Tiles city={city} placeholder="loading" />;
  return <Snapshot result={fromQuoteFile(file, city.board.instruments.map((i) => i.symbol))} city={city} />;
}

function Snapshot({ result, city }: { result: MarketResult; city: City }) {
  if (result.state === "unavailable" || result.quotes.length === 0) return <Tiles city={city} placeholder="unavailable" />;
  const bySymbol = new Map(result.quotes.map((q) => [q.symbol, q]));
  return (
    <>
      <Grid>
        {city.board.instruments.map((i) => (
          <Tile key={i.symbol} instrument={i} quote={bySymbol.get(i.symbol)} />
        ))}
      </Grid>
      <p className="text-xs text-gray-500 mt-4 text-right">
        {result.state === "stale" && "New prices could not be fetched, so the last copy is shown. "}
        Source: Yahoo Finance{result.fetchedAt ? `, as of ${fmtTime(result.fetchedAt, city.timeZone)} ${city.name} time` : ""}. For informational purposes only. Market data may be
        delayed. Changes are from the previous close. Where a tile names an ETF or a company, it stands in for an instrument with no free feed. See{" "}
        <TextLink to="/legal/market-data">market data terms</TextLink>.
      </p>
    </>
  );
}

const PLACEHOLDER_NOTE = {
  loading: "Loading quotes.",
  unavailable: "Quotes are unavailable right now. Prices are shown only when the provider supplies them; please try again later.",
} as const;

/** The tiles with their labels but no prices, so the layout holds while quotes are missing. */
function Tiles({ city, placeholder }: { city: City; placeholder: keyof typeof PLACEHOLDER_NOTE }) {
  return (
    <>
      <Grid busy={placeholder === "loading"}>
        {city.board.instruments.map((i) => (
          <Tile key={i.symbol} instrument={i} loading={placeholder === "loading"} />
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

/** Yields to three places, as in the original; large prices to two; otherwise the provider's own precision. */
const decimalsFor = (q: Quote, unit: Instrument["unit"]) => (unit === "percent" ? 3 : q.price >= 50 ? 2 : (q.decimals ?? 2));

function Tile({ instrument, quote, loading = false }: { instrument: Instrument; quote?: Quote; loading?: boolean }) {
  const { label, unit } = instrument;
  const d = quote ? decimalsFor(quote, unit) : 2;
  const tone = !quote || quote.change === 0 ? "text-gray-500" : "text-gray-900";
  const arrow = !quote || quote.change === 0 ? "" : quote.change > 0 ? "\u25B2 " : "\u25BC ";
  return (
    <div className="p-4 border border-gray-200 bg-white text-center rounded-sm shadow-sm">
      <h4 className="font-semibold text-gray-800 text-sm truncate" title={quote?.name ?? label}>
        {label}
      </h4>
      {quote ? (
        <>
          <p className="text-xl font-mono mt-2">
            {formatNumber(quote.price, d)}
            {unit === "percent" ? "%" : ""}
          </p>
          <div className={`mt-1 text-sm font-semibold ${tone}`}>
            <span className="whitespace-nowrap">
              <span aria-hidden="true">{arrow}</span>
              {formatSigned(quote.change, d)}
            </span>
            <span className="ml-2 inline-block whitespace-nowrap">({formatPercent(quote.percentChange)})</span>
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
