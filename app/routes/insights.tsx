import { ArticleList } from "~/components/ArticleList";
import { LinkList, PageHeader, Section } from "~/components/ui";
import { CATEGORIES, sortedArticles } from "~/content/insights";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.insights);

export default function Insights() {
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.insights.title}
        trail={trailFor(PAGES.insights.path, PAGES.insights.title)}
        lead="Explainers and perspectives from across the firm on capital markets, private capital and family wealth. They are not research reports or recommendations to buy or sell."
      />
      <Section title="Latest" id="latest">
        <ArticleList items={sortedArticles().slice(0, 6)} />
      </Section>
      <Section title="Topics" id="topics">
        <LinkList columns={2} items={CATEGORIES.map((c) => ({ to: c.page.path, title: c.page.title, summary: c.page.summary }))} />
      </Section>
      <Section title="More from the firm" id="more">
        <LinkList
          columns={2}
          items={[PAGES.institute, PAGES.research, PAGES.subscribe].map((p) => ({ to: p.path, title: p.title, summary: p.summary }))}
        />
      </Section>
    </div>
  );
}
