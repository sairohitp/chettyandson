import { Link } from "react-router";
import { DataTable, Note, PageHeader, Section, TextLink } from "~/components/ui";
import { funds } from "~/content/funds";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.fees);

export default function Fees() {
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.fees.title}
        trail={trailFor(PAGES.fees.path, PAGES.fees.title)}
        lead="What each fund costs to own. The expense ratio is deducted from the fund's assets each year and is already reflected in its NAV."
      />
      <Section title="Fund costs" id="costs">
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
            { header: "Expense ratio", cell: (f) => f.expenseRatio },
            { header: "Minimum", cell: (f) => f.minimum },
            { header: "Exit load", cell: (f) => f.exitLoad },
          ]}
        />
        <Note>Direct plans of the Indian schemes have lower expense ratios than the regular plans shown, because no distributor commission is paid.</Note>
      </Section>
      <Section title="Other costs" id="other">
        <p className="leading-relaxed">
          Brokers and platforms may charge their own fees. We do not charge fees to buy units. Ways to invest are explained in <TextLink to="/reference/how-to-invest">How to Invest</TextLink>.
        </p>
      </Section>
    </div>
  );
}
