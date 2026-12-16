import { ArticleList } from "~/components/ArticleList";
import { PageCards } from "~/components/Blocks";
import { PageHeader, SubSection } from "~/components/ui";
import { sortedArticles } from "~/content/insights";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.insights);

export default function Insights() {
  return (
    <PageHeader
      title={PAGES.insights.title}
      trail={trailFor(PAGES.insights.path, PAGES.insights.title)}
      lead="Expert analysis and timely market intelligence from our team. We provide in-depth research, product analysis and market commentary to help you stay informed and navigate the complexities of the global markets. Notes are not recommendations to buy or sell."
    >
      <SubSection title="Latest" id="latest">
        <ArticleList items={sortedArticles().slice(0, 6)} />
      </SubSection>
      <SubSection title="Core Research" id="core">
        <PageCards paths={[PAGES.economicResearch.path, PAGES.productAnalysis.path, PAGES.marketCommentary.path]} />
      </SubSection>
      <SubSection title="Thematic Insights" id="thematic">
        <PageCards paths={[PAGES.tradeWars.path, PAGES.esg.path, PAGES.digitalAssets.path]} />
      </SubSection>
      <SubSection title="India and Family Capital" id="india">
        <PageCards paths={[PAGES.capitalMarketsInsights.path, PAGES.privateCapitalInsights.path, PAGES.wealthInsights.path]} />
      </SubSection>
      <SubSection title="More From the Firm" id="more">
        <PageCards paths={[PAGES.globalResearch.path, PAGES.press.path, PAGES.education.path]} />
      </SubSection>
    </PageHeader>
  );
}
