import { data } from "react-router";
import { DataTable, Facts, Note, PageHeader, Section, TextLink } from "~/components/ui";
import { getFund } from "~/content/funds";
import { formatDate, formatMoney, formatNumber, formatPercent } from "~/lib/format";
import { PAGES, pageMeta } from "~/lib/site";
import type { Route } from "./+types/fund";

export function loader({ params }: Route.LoaderArgs) {
  const fund = getFund(params.id);
  if (!fund) throw data(null, { status: 404, statusText: "Not Found" });
  return { fund };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Fund not found | Chetty & Son" }];
  const { fund } = loaderData;
  return pageMeta({ path: `/funds/${fund.id}`, title: fund.name, summary: fund.objective.split(". ")[0] + "." });
}

export default function FundPage({ loaderData }: Route.ComponentProps) {
  const { fund } = loaderData;
  const [latest, previous] = fund.navHistory;
  const monthChange = previous ? ((latest.nav - previous.nav) / previous.nav) * 100 : null;

  return (
    <article className="mx-auto max-w-read">
      <PageHeader
        title={fund.name}
        trail={[{ label: "Home", to: "/" }, { label: "Mutual Funds", to: PAGES.funds.path }, { label: fund.name }]}
        lead={fund.objective}
      />

      <Section title="Fund facts" id="facts">
        <Facts
          rows={[
            ["Manager", fund.manager],
            ["Type", `${fund.category}: ${fund.type}`],
            ["Fund code", fund.code],
            ["Benchmark", fund.benchmark],
            ["Inception", fund.inception],
            ["Net assets", fund.netAssets],
            ["Expense ratio", fund.expenseRatio],
            ["Minimum investment", fund.minimum],
            ["Exit load", fund.exitLoad],
            ["Portfolio manager", `${fund.portfolioManager.name}. ${fund.portfolioManager.bio}`],
          ]}
        />
      </Section>

      <Section title="Risk" id="risk" aside={fund.risk.rating}>
        <p className="leading-relaxed">{fund.risk.description}</p>
      </Section>

      <Section title="Net asset value" id="nav" aside={`${formatMoney(fund.currency, latest.nav)} on ${formatDate(latest.date)}`}>
        {monthChange !== null && (
          <p className="mb-4 leading-relaxed">
            Change over the month: <span className="figures font-semibold">{formatPercent(monthChange)}</span>
            {latest.distribution ? " before the distribution paid this month." : "."}
          </p>
        )}
        <DataTable
          rows={fund.navHistory}
          rowKey={(r) => r.date}
          columns={[
            { header: "Month end", cell: (r) => formatDate(r.date) },
            { header: "NAV", cell: (r) => formatMoney(fund.currency, r.nav), align: "right" },
            { header: "Distribution per unit", cell: (r) => (r.distribution ? formatMoney(fund.currency, r.distribution) : "None"), align: "right" },
          ]}
        />
        <Note>
          Past performance does not predict future results. All funds are listed with their distributions on <TextLink to="/investors/nav-dividends">NAV & Dividends</TextLink>.
        </Note>
      </Section>

      <Section title="Largest holdings" id="holdings">
        <DataTable
          rows={fund.holdings}
          rowKey={(h) => h.name}
          columns={[
            { header: "Holding", cell: (h) => h.name },
            { header: "Share of fund", cell: (h) => `${formatNumber(h.weight, 1)}%`, align: "right" },
          ]}
        />
      </Section>

      <Section title="Allocation" id="allocation">
        <ul className="space-y-3">
          {fund.allocation.map((a) => (
            <li key={a.label}>
              <div className="flex justify-between gap-4 text-[0.9375rem]">
                <span>{a.label}</span>
                <span className="figures">{formatNumber(a.weight, 1)}%</span>
              </div>
              <div className="mt-1 h-1.5 bg-wash" aria-hidden="true">
                <div className="h-full bg-accent/70" style={{ width: `${Math.min(a.weight, 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="How to invest" id="invest">
        <p className="leading-relaxed">
          See <TextLink to="/reference/how-to-invest">How to Invest</TextLink> and the costs on the <TextLink to="/reference/fees">Fees</TextLink> page. Questions about this fund can be sent through the{" "}
          <TextLink to="/contact?topic=investor-relations">contact form</TextLink>.
        </p>
      </Section>
    </article>
  );
}
