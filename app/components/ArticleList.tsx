import { LinkList } from "./ui";
import { formatDate, getCategory, type Article } from "~/content/insights";

export function ArticleList({ items, showCategory = true }: { items: Article[]; showCategory?: boolean }) {
  return (
    <LinkList
      items={items.map((a) => ({
        to: `/insights/articles/${a.id}`,
        title: a.title,
        summary: a.summary,
        meta: (
          <>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
            {showCategory && <> in {getCategory(a.category)?.page.title}</>}
          </>
        ),
      }))}
    />
  );
}
