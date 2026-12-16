import { data } from "react-router";
import { ArticleList } from "~/components/ArticleList";
import { ArrowLink, PageHeader, SubSection } from "~/components/ui";
import { articlesIn, getCategory } from "~/content/insights";
import { pageMeta, trailFor } from "~/lib/site";
import type { Route } from "./+types/insight-category";

export function loader({ params }: Route.LoaderArgs) {
  const category = getCategory(params.category);
  if (!category) throw data(null, { status: 404, statusText: "Not Found" });
  return { category, items: articlesIn(category.slug) };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return loaderData ? pageMeta(loaderData.category.page) : [{ title: "Page not found | Chetty & Son" }];
}

export default function InsightCategory({ loaderData }: Route.ComponentProps) {
  const { category, items } = loaderData;
  return (
    <PageHeader title={category.page.title} trail={trailFor(category.page.path, category.page.title)} lead={category.page.summary}>
      <SubSection title="Notes" id="notes">
        {items.length > 0 ? <ArticleList items={items} showCategory={false} /> : <p className="text-gray-600">No notes have been published in this topic yet.</p>}
        <ArrowLink to="/insights">All Insights</ArrowLink>
      </SubSection>
    </PageHeader>
  );
}
