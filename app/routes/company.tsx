import { data } from "react-router";
import { DataTable, Facts, Mail, Note, PageHeader, Section } from "~/components/ui";
import { getCompany, type BalanceRow, type OtherRow, type PnlRow } from "~/content/companies";
import { formatCrore, formatNumber } from "~/lib/format";
import { PAGES, pageMeta } from "~/lib/site";
import type { Route } from "./+types/company";

export function loader({ params }: Route.LoaderArgs) {
  const company = getCompany(params.id);
  if (!company) throw data(null, { status: 404, statusText: "Not Found" });
  return { company };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Company not found | Chetty & Son" }];
  const { company } = loaderData;
  return pageMeta({ path: `/companies/${company.id}`, title: company.name, summary: company.brief });
}

const cr = (n: number) => formatCrore(n);

const BALANCE: [keyof BalanceRow, string, boolean?][] = [
  ["equityShareCapital", "Equity share capital"],
  ["reservesAndSurplus", "Reserves and surplus"],
  ["shareholderFunds", "Shareholders' funds", true],
  ["nonCurrentLiabilities", "Non-current liabilities"],
  ["currentLiabilities", "Current liabilities"],
  ["totalLiabilities", "Total equity and liabilities", true],
  ["tangibleAssets", "Tangible assets"],
  ["intangibleAssets", "Intangible assets"],
  ["nonCurrentInvestments", "Non-current investments"],
  ["nonCurrentAssets", "Total non-current assets", true],
  ["cashAndEquivalents", "Cash and cash equivalents"],
  ["currentAssets", "Total current assets", true],
  ["totalAssets", "Total assets", true],
];

const OTHER: [keyof OtherRow, string][] = [
  ["contingentLiabilities", "Contingent liabilities"],
  ["foreignExchangeExpenditure", "Foreign exchange expenditure"],
  ["otherEarnings", "Other earnings"],
];

/** A statement laid out with line items as rows and fiscal years as columns. */
function Statement<T extends { year: string }>({ rows, lines, caption }: { rows: T[]; lines: [keyof T, string, boolean?][]; caption: string }) {
  return (
    <DataTable
      caption={caption}
      rows={lines}
      rowKey={([key]) => String(key)}
      columns={[
        { header: "", cell: ([, label, strong]) => <span className={strong ? "font-semibold" : ""}>{label}</span> },
        ...rows.map((r) => ({
          header: r.year,
          align: "right" as const,
          cell: ([key, , strong]: [keyof T, string, boolean?]) => <span className={strong ? "font-semibold" : ""}>{cr(r[key] as number)}</span>,
        })),
      ]}
    />
  );
}

export default function CompanyPage({ loaderData }: Route.ComponentProps) {
  const { company: c } = loaderData;
  const pnl: [keyof PnlRow, string, boolean?][] = [
    ["revenue", "Revenue"],
    ["netIncome", "Net profit", true],
  ];
  return (
    <article className="mx-auto max-w-read">
      <PageHeader title={c.name} trail={[{ label: "Home", to: "/" }, { label: PAGES.companies.title, to: PAGES.companies.path }, { label: c.name }]} lead={c.brief} />

      <Section title="About the company" id="about">
        <div className="space-y-4 leading-relaxed">
          {c.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section title="Operations" id="operations">
        <div className="space-y-4 leading-relaxed">
          {c.operations.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-6">
          <Facts
            rows={[
              ["Sector", c.sector],
              ["Headquarters", c.headquarters],
              ["Owned since", String(c.acquired)],
              ["Chetty & Son ownership", `${c.ownership}%`],
              ["Employees", c.employees],
            ]}
          />
        </div>
      </Section>

      <Section title="Profit and loss" id="pnl" aside="₹ crore">
        <Statement rows={c.pnl} lines={pnl} caption="Fiscal years ending March 31" />
        <Note>
          Net margin in the latest year: {formatNumber((c.pnl[0].netIncome / c.pnl[0].revenue) * 100, 1)}%.
        </Note>
      </Section>

      <Section title="Balance sheet" id="balance-sheet" aside="₹ crore">
        <Statement rows={c.balanceSheet} lines={BALANCE} caption="As at March 31 of each fiscal year" />
      </Section>

      <Section title="Other information" id="other" aside="₹ crore">
        <Statement rows={c.other} lines={OTHER} caption="Fiscal years ending March 31" />
      </Section>

      <Section title="Capital history" id="capital">
        <DataTable
          rows={c.capitalHistory}
          rowKey={(r) => String(r.year) + r.description}
          columns={[
            { header: "Year", cell: (r) => r.year },
            { header: "Event", cell: (r) => r.description },
          ]}
        />
      </Section>

      <Section title="Contact" id="contact">
        <p>
          {c.contact.team}: <Mail box={c.contact.box} />
        </p>
      </Section>
    </article>
  );
}
