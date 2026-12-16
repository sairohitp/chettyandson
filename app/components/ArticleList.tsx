import { Link } from "react-router";
import { formatDate, getCategory, type Article } from "~/content/insights";

/** The original insights list: a linked title, date and author, then the summary. */
export function ArticleList({ items, showCategory = true }: { items: Article[]; showCategory?: boolean }) {
  return (
    <ul className="space-y-4">
      {items.map((a) => (
        <li key={a.id} className="pb-4 border-b border-gray-200">
          <Link to={`/insights/articles/${a.id}`} prefetch="intent" className="text-blue-900 hover:underline text-xl font-semibold text-left">
            {a.title}
          </Link>
          <div className="text-sm text-gray-500 mt-1">
            <time dateTime={a.date}>{formatDate(a.date)}</time> by <span>{a.author}</span>
            {showCategory && <> in {getCategory(a.category)?.page.title}</>}
          </div>
          <p className="text-gray-700 mt-2">{a.summary}</p>
        </li>
      ))}
    </ul>
  );
}
