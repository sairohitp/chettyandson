import { Link } from "react-router";
import { PageHeader } from "~/components/ui";
import { sortedArticles } from "~/content/insights";
import { FOOTER_LINKS, NAV, PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.sitemap);

type Item = { to: string; title: string };

/** The original sitemap column: a heading, then links. */
function SitemapSection({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <h3 className="mb-4">{title}</h3>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="text-blue-900 hover:underline text-left">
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
  const sections: { title: string; items: Item[] }[] = [];
  for (const group of NAV) {
    const hasOverview = group.columns.some((c) => c.pages.some((p) => p.path === group.path));
    group.columns.forEach((col, i) => {
      const items = toItems(col.pages);
      if (i === 0 && !hasOverview) items.unshift({ to: group.path, title: `${group.label} Overview` });
      sections.push({ title: group.columns.length > 1 ? `${group.label}: ${col.heading}` : col.heading, items });
    });
  }
  sections.push({ title: "Insights: Articles", items: sortedArticles().map((a) => ({ to: `/insights/articles/${a.id}`, title: a.title })) });
  sections.push({ title: "Legal & Utilities", items: [{ to: "/", title: "Home" }, ...toItems(FOOTER_LINKS)] });

  return (
    <PageHeader title={PAGES.sitemap.title} trail={trailFor(PAGES.sitemap.path, PAGES.sitemap.title)}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
        {sections.map((s) => (
          <SitemapSection key={s.title} title={s.title} items={s.items} />
        ))}
      </div>
    </PageHeader>
  );
}
