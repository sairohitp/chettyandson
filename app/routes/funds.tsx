import { Link } from "react-router";
import { DataTable, Note, PageHeader, Section, TextLink } from "~/components/ui";
import { funds, type Fund } from "~/content/funds";
import { formatMoney, formatShortDate } from "~/lib/format";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.funds);

function FundTable({ rows }: { rows: Fund[] }) {
  return (
    <DataTable
      rows={rows}
      rowKey={(f) => f.id}
      columns={[
        {
          header: "Fund",
          cell: (f) => (
            <>
              <Link to={`/funds/${f.id}`} className="font-semibold text-accent hover:underline" prefetch="intent">
                {f.name}
              </Link>
              <span className="block text-sm text-muted">{f.type}</span>
            </>
          ),
        },
        { header: "Risk", cell: (f) => f.risk.rating },
        { header: "Expense ratio", cell: (f) => f.expenseRatio.replace(/ \(.*\)/, ""), align: "right" },
        {
          header: "NAV",
          align: "right",
          cell: (f) => (
            <>
              {formatMoney(f.currency, f.navHistory[0].nav)}
              <span className="block text-sm text-muted">{formatShortDate(f.navHistory[0].date)}</span>
            </>
          ),
        },
      ]}
    />
  );
}

export default function Funds() {
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.funds.title}
        trail={trailFor(PAGES.funds.path, PAGES.funds.title)}
        lead="Chetty & Son Asset Management, LLC manages three US mutual funds. C&S Mutual Fund (India) manages three Indian schemes. All six follow the same investment philosophy."
      />
      <Section title="US funds" id="us">
        <FundTable rows={funds.filter((f) => f.domicile === "United States")} />
      </Section>
      <Section title="Indian schemes" id="india">
        <FundTable rows={funds.filter((f) => f.domicile === "India")} />
        <Note>NAVs are month-end values. Indian schemes are shown for the regular plan.</Note>
      </Section>
      <Section title="Before you invest" id="before">
        <p className="leading-relaxed">
          Read the fund's offering documents, and check its costs on the <TextLink to="/reference/fees">Fees</TextLink> page. How to buy each fund is explained in{" "}
          <TextLink to="/reference/how-to-invest">How to Invest</TextLink>. Past performance does not predict future results.
        </p>
      </Section>
    </div>
  );
}
