import { Link } from "react-router";
import { PageHeader, Section } from "~/components/ui";
import { companies } from "~/content/companies";
import { funds } from "~/content/funds";
import { sortedArticles } from "~/content/insights";
import { letters } from "~/content/letters";
import { FOOTER_LINKS, NAV, PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.sitemap);

type Item = { to: string; title: string };

function Column({ heading, items }: { heading: string; items: Item[] }) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold text-muted">{heading}</h3>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="text-accent hover:underline">
              {i.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const toItems = (pages: { path: string; title: string }[]) => pages.map((p) => ({ to: p.path, title: p.title }));

export default function Sitemap() {
  return (
    <div>
      <PageHeader title={PAGES.sitemap.title} trail={trailFor(PAGES.sitemap.path, PAGES.sitemap.title)} lead="Every page on this site, grouped as in the main menu." />
      {NAV.map((group) => (
        <Section key={group.label} title={group.label}>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {group.columns.map((col, i) => {
              const items = toItems(col.pages);
              const hasOverview = group.columns.some((c) => c.pages.some((p) => p.path === group.path));
              if (i === 0 && !hasOverview) items.unshift({ to: group.path, title: `${group.label} overview` });
              return <Column key={col.heading} heading={col.heading} items={items} />;
            })}
            {group.label === "Our Investments" && (
              <>
                <Column heading="Funds" items={funds.map((f) => ({ to: `/funds/${f.id}`, title: f.name }))} />
                <Column heading="Companies" items={companies.map((c) => ({ to: `/companies/${c.id}`, title: c.name }))} />
              </>
            )}
            {group.label === "Investor Relations" && <Column heading="Letters" items={letters.map((l) => ({ to: `/investors/letters/${l.year}`, title: `${l.year} letter` }))} />}
            {group.label === "Insights" && <Column heading="Notes" items={sortedArticles().map((a) => ({ to: `/insights/articles/${a.id}`, title: a.title }))} />}
          </div>
        </Section>
      ))}
      <Section title="Site information">
        <Column heading="Legal and utility" items={[{ to: "/", title: "Home" }, ...toItems(FOOTER_LINKS)]} />
      </Section>
    </div>
  );
}
