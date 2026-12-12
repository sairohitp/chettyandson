import { data } from "react-router";
import { ArticleList } from "~/components/ArticleList";
import { PageHeader, Section, TextLink } from "~/components/ui";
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
    <div className="mx-auto max-w-read">
      <PageHeader title={category.page.title} trail={trailFor(category.page.path, category.page.title)} lead={category.page.summary} />
      <Section title="Notes" id="notes">
        {items.length > 0 ? <ArticleList items={items} showCategory={false} /> : <p className="text-muted">No notes have been published in this topic yet.</p>}
      </Section>
      <p className="mt-10">
        <TextLink to="/insights">All insights</TextLink>
      </p>
    </div>
  );
}
