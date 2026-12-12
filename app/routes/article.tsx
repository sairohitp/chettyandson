import { data } from "react-router";
import { ArticleList } from "~/components/ArticleList";
import { Inline } from "~/components/Blocks";
import { PageHeader, Section } from "~/components/ui";
import { articlesIn, formatDate, getArticle, getCategory } from "~/content/insights";
import { pageMeta } from "~/lib/site";
import type { Route } from "./+types/article";

export function loader({ params }: Route.LoaderArgs) {
  const article = getArticle(params.id);
  const category = article && getCategory(article.category);
  if (!article || !category) throw data(null, { status: 404, statusText: "Not Found" });
  return { article, category, more: articlesIn(category.slug).filter((a) => a.id !== article.id) };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Article not found | Chetty & Son" }];
  const { article } = loaderData;
  return pageMeta({ path: `/insights/articles/${article.id}`, title: article.title, summary: article.summary }).map((m) =>
    "property" in m && m.property === "og:type" ? { property: "og:type", content: "article" } : m,
  );
}

export default function ArticlePage({ loaderData }: Route.ComponentProps) {
  const { article, category, more } = loaderData;
  return (
    <article className="mx-auto max-w-read">
      <PageHeader
        title={article.title}
        trail={[{ label: "Home", to: "/" }, { label: "Insights", to: "/insights" }, { label: category.page.title, to: category.page.path }, { label: "Note" }]}
        lead={article.summary}
      />
      <p className="-mt-4 mb-8 text-sm text-muted">
        {article.author}. <time dateTime={article.date}>{formatDate(article.date)}</time>
      </p>
      <div className="prose">
        {article.body.map((p) => (
          <p key={p}>
            <Inline text={p} />
          </p>
        ))}
      </div>
      <p className="mt-8 border-t border-rule pt-4 text-sm text-muted">This note explains our thinking. It is not a recommendation to buy or sell any security.</p>
      {more.length > 0 && (
        <Section title={`More in ${category.page.title}`} id="more">
          <ArticleList items={more} showCategory={false} />
        </Section>
      )}
    </article>
  );
}
