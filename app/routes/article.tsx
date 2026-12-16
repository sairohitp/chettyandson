import { data } from "react-router";
import { ArticleList } from "~/components/ArticleList";
import { Inline } from "~/components/Blocks";
import { Breadcrumb, ContentSection, SubSection } from "~/components/ui";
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
    <article>
      <Breadcrumb trail={[{ label: "Home", to: "/" }, { label: "Insights", to: "/insights" }, { label: category.page.title, to: category.page.path }, { label: article.title }]} />
      <ContentSection title={article.title}>
        <div className="text-base text-gray-500 -mt-4 mb-8">
          <time dateTime={article.date}>{formatDate(article.date)}</time> | <span>by {article.author}</span> | Category: <span>{category.page.title}</span>
        </div>
        <div className="space-y-4 text-lg leading-relaxed text-gray-800">
          {article.body.map((p) => (
            <p key={p}>
              <Inline text={p} />
            </p>
          ))}
        </div>
        <p className="pt-4 border-t border-gray-200 text-gray-500">This note explains our thinking. It is not a recommendation to buy or sell any security.</p>
        {more.length > 0 && (
          <SubSection title={`More in ${category.page.title}`} id="more">
            <ArticleList items={more} showCategory={false} />
          </SubSection>
        )}
      </ContentSection>
    </article>
  );
}
