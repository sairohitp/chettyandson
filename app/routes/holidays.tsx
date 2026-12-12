import { DataTable, Note, PageHeader, Section, TextLink } from "~/components/ui";
import { nyseHolidays } from "~/lib/holidays";
import { CITIES, formatWindows } from "~/lib/markets";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import type { Route } from "./+types/holidays";

export const meta = () => pageMeta(PAGES.holidays);

export function loader() {
  const year = new Date().getUTCFullYear();
  return { year, years: [year, year + 1].map((y) => ({ year: y, holidays: nyseHolidays(y) })) };
}

const day = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

export default function Holidays({ loaderData }: Route.ComponentProps) {
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.holidays.title}
        trail={trailFor(PAGES.holidays.path, PAGES.holidays.title)}
        lead="Regular trading hours of the main exchange in each city where we have an office, and the full-day holidays of the New York Stock Exchange."
      />
      <Section title="Regular trading hours" id="hours">
        <DataTable
          rows={CITIES}
          rowKey={(c) => c.id}
          columns={[
            { header: "Exchange", cell: (c) => c.exchange.name },
            { header: "City", cell: (c) => c.name },
            { header: "Continuous trading, local time", cell: (c) => formatWindows(c.exchange.sessions) },
          ]}
        />
        <Note>Monday to Friday, excluding each exchange's holidays. Opening and closing auctions are not shown. The Singapore Exchange closes for a lunch break from 12:00 to 13:00.</Note>
      </Section>
      {loaderData.years.map(({ year, holidays }) => (
        <Section key={year} title={`NYSE holidays, ${year}`} id={`nyse-${year}`}>
          <DataTable
            rows={holidays}
            rowKey={(h) => h.date}
            columns={[
              { header: "Holiday", cell: (h) => h.name },
              { header: "Date observed", cell: (h) => <time dateTime={h.date}>{day(h.date)}</time> },
            ]}
          />
        </Section>
      ))}
      <Note>
        Holidays are calculated from the exchange's standing rules and do not include early closes or unscheduled closures. Always confirm with the exchange's own calendar at{" "}
        <a className="link" href="https://www.nyse.com/trade/hours-calendars" rel="noopener noreferrer" target="_blank">
          nyse.com
        </a>
        . Current market status is shown on the <TextLink to="/">home page</TextLink>.
      </Note>
    </div>
  );
}
