import { ArticleList } from "~/components/ArticleList";
import { PageCards } from "~/components/Blocks";
import { PageHeader, SubSection } from "~/components/ui";
import { CATEGORIES, sortedArticles } from "~/content/insights";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.insights);

export default function Insights() {
  return (
    <PageHeader
      title={PAGES.insights.title}
      trail={trailFor(PAGES.insights.path, PAGES.insights.title)}
      lead="Explainers and perspectives from across the firm on capital markets, private capital and family wealth. They are not research reports or recommendations to buy or sell."
    >
      <SubSection title="Latest" id="latest">
        <ArticleList items={sortedArticles().slice(0, 6)} />
      </SubSection>
      <SubSection title="Topics" id="topics">
        <PageCards paths={CATEGORIES.map((c) => c.page.path)} />
      </SubSection>
      <SubSection title="More From the Firm" id="more">
        <PageCards paths={[PAGES.institute.path, PAGES.research.path, PAGES.subscribe.path]} />
      </SubSection>
    </PageHeader>
  );
}
