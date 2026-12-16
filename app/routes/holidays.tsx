import { DataTable, Note, PageHeader, SubSection, TextLink } from "~/components/ui";
import { nyseHolidays } from "~/lib/holidays";
import { EXCHANGES, formatWindows } from "~/lib/markets";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import { useEffect, useState } from "react";
import type { Route } from "./+types/holidays";

export const meta = () => pageMeta(PAGES.tradingHours);

const day = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

export function loader() {
  return { year: new Date().getUTCFullYear() };
}

/**
 * The first render uses the server's (or build's) year so hydration matches; the browser then
 * switches to its own year, so a pre-rendered copy does not go stale after New Year.
 */
function useYear(initial: number) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getUTCFullYear()), []);
  return year;
}

export default function Holidays({ loaderData }: Route.ComponentProps) {
  const year = useYear(loaderData.year);
  const years = [year, year + 1].map((y) => ({ year: y, holidays: nyseHolidays(y) }));
  return (
    <PageHeader
      title={PAGES.tradingHours.title}
      trail={trailFor(PAGES.tradingHours.path, PAGES.tradingHours.title)}
      lead="Regular trading hours of the main exchange for each city on our home page, the New York Stock Exchange's hours, and its full-day holidays. NSE and BSE publish their holiday calendars each year on their own websites."
    >
      <SubSection title="Regular Trading Hours" id="hours">
        <div className="space-y-4">
          <DataTable
            rows={Object.values(EXCHANGES)}
            rowKey={(x) => x.short}
            columns={[
              { header: "Exchange", cell: (x) => x.name },
              { header: "City", cell: (x) => x.city },
              { header: "Continuous trading, local time", mono: true, cell: (x) => formatWindows(x.sessions) },
            ]}
          />
          <Note>
            Monday to Friday, excluding each exchange's holidays. Opening and closing auctions are not shown. The Singapore Exchange closes for a lunch break from 12:00 to 13:00. Bengaluru and
            Delhi trade on the National Stock Exchange of India. Since 6 December 2026, Nasdaq and NYSE Arca also trade 23 hours a day, from 21:00 New York time on Sunday to 20:00 on
            Friday with a pause from 20:00 to 21:00; official opening and closing prices are still set at 09:30 and 16:00. Our office hours follow that 23/5 trading day.
          </Note>
        </div>
      </SubSection>
      {years.map(({ year, holidays }) => (
        <SubSection key={year} title={`NYSE Holidays, ${year}`} id={`nyse-${year}`}>
          <DataTable
            rows={holidays}
            rowKey={(h) => h.date}
            columns={[
              { header: "Holiday", cell: (h) => h.name },
              { header: "Date observed", cell: (h) => <time dateTime={h.date}>{day(h.date)}</time> },
            ]}
          />
        </SubSection>
      ))}
      <Note>
        Holidays are calculated from the exchange's standing rules and do not include early closes or unscheduled closures. Always confirm with the exchange's own calendar at{" "}
        <a className="text-blue-900 hover:underline" href="https://www.nyse.com/trade/hours-calendars" rel="noopener noreferrer" target="_blank">
          nyse.com
        </a>
        . Current market status is shown on the <TextLink to="/">home page</TextLink>.
      </Note>
    </PageHeader>
  );
}
