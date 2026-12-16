import { Form, Link, useLoaderData } from "react-router";
import { Icon } from "~/components/icons";
import { ContentSection } from "~/components/ui";
import type { SearchHit } from "~/lib/search";
import { PAGES, pageMeta } from "~/lib/site";

type Data = { query: string; hits: SearchHit[] };

export const meta = ({ loaderData }: { loaderData?: Data }) => [
  ...pageMeta(PAGES.search, loaderData?.query ? `Search: ${loaderData.query}` : "Search"),
  { name: "robots", content: "noindex" },
];

export default function SearchPage() {
  const { query, hits } = useLoaderData<Data>();
  return (
    <ContentSection title={query ? `Search Results for "${query}"` : "Search"}>
      <Form method="get" role="search" className="flex items-center bg-white border border-gray-300 rounded-full shadow-sm max-w-md">
        <label htmlFor="q" className="sr-only">
          Search the site
        </label>
        <input id="q" name="q" type="search" defaultValue={query} placeholder="Search..." className="pl-4 pr-2 py-2 text-base flex-1 bg-transparent rounded-full focus:outline-none" />
        <button type="submit" className="px-3 text-gray-500 hover:text-black" aria-label="Submit search">
          <Icon name="search" className="w-5 h-5" />
        </button>
      </Form>
      <div className="min-h-[200px]" aria-live="polite">
        {query.length >= 2 && hits.length > 0 ? (
          <ul className="space-y-4">
            {hits.map((h) => (
              <li key={h.path} className="pb-4 border-b border-gray-200">
                <Link to={h.path} prefetch="intent" className="text-blue-900 hover:underline text-xl font-semibold text-left">
                  {h.title}
                </Link>
                <div className="text-sm text-gray-500 mt-1">{h.section}</div>
                <p className="text-gray-600 mt-1">{h.summary}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center text-gray-600 pt-8">
            <Icon name="search" className="w-12 h-12 mx-auto mb-4" />
            {query.length < 2 ? (
              <p className="text-lg">Enter at least two letters.</p>
            ) : (
              <>
                <p className="text-lg">No results found for "{query}".</p>
                <p className="text-base mt-2">
                  Please try a different search term, or browse the{" "}
                  <Link to="/sitemap" className="text-blue-900 hover:underline">
                    sitemap
                  </Link>
                  .
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </ContentSection>
  );
}
