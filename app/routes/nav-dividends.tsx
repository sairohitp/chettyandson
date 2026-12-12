import { Link } from "react-router";
import { DataTable, Note, PageHeader, Section } from "~/components/ui";
import { funds } from "~/content/funds";
import { formatDate, formatMoney, formatPercent } from "~/lib/format";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.navDividends);

export default function NavDividends() {
  const asOf = funds[0].navHistory[0].date;
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.navDividends.title}
        trail={trailFor(PAGES.navDividends.path, PAGES.navDividends.title)}
        lead={`Month-end net asset values for every fund, as of ${formatDate(asOf)}, and the distributions paid over the last six months.`}
      />
      <Section title="Latest NAV" id="nav">
        <DataTable
          rows={funds}
          rowKey={(f) => f.id}
          columns={[
            {
              header: "Fund",
              cell: (f) => (
                <Link to={`/funds/${f.id}`} className="font-semibold text-accent hover:underline" prefetch="intent">
                  {f.name}
                </Link>
              ),
            },
            { header: "NAV", cell: (f) => formatMoney(f.currency, f.navHistory[0].nav), align: "right" },
            {
              header: "One month",
              align: "right",
              cell: (f) => {
                const [a, b] = f.navHistory;
                return b ? formatPercent(((a.nav - b.nav) / b.nav) * 100) : "";
              },
            },
          ]}
        />
        <Note>One-month change is the change in NAV and does not add back distributions paid in the month.</Note>
      </Section>
      <Section title="Distributions" id="distributions">
        <DataTable
          rows={funds.flatMap((f) => f.navHistory.filter((r) => r.distribution).map((r) => ({ fund: f, row: r })))}
          rowKey={(d) => d.fund.id + d.row.date}
          columns={[
            { header: "Fund", cell: (d) => d.fund.name },
            { header: "Month", cell: (d) => formatDate(d.row.date) },
            { header: "Per unit", cell: (d) => formatMoney(d.fund.currency, d.row.distribution ?? 0), align: "right" },
          ]}
        />
        <Note>Funds not listed paid no distribution in the period. Distributions reduce the NAV by the amount paid.</Note>
      </Section>
    </div>
  );
}
