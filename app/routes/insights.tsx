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
        lead="Notes from our research and investment staff. They explain how we think about economies, instruments and companies. They are not recommendations to buy or sell."
      />
      <Section title="Latest notes" id="latest">
        <ArticleList items={sortedArticles().slice(0, 6)} />
      </Section>
      <Section title="Topics" id="topics">
        <LinkList columns={2} items={CATEGORIES.map((c) => ({ to: c.page.path, title: c.page.title, summary: c.page.summary }))} />
      </Section>
      <Section title="Reference" id="reference">
        <LinkList
          columns={2}
          items={[PAGES.calendar, PAGES.ourName, PAGES.publications].map((p) => ({ to: p.path, title: p.title, summary: p.summary }))}
        />
      </Section>
    </div>
  );
}
