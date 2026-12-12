import { Form, Link, useLoaderData } from "react-router";
import { PageHeader } from "~/components/ui";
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
    <div className="mx-auto max-w-read">
      <PageHeader title="Search" />
      <Form method="get" role="search" className="flex gap-2">
        <label htmlFor="q" className="sr-only">
          Search the site
        </label>
        <input id="q" name="q" type="search" defaultValue={query} placeholder="Services, platforms, insights" className="min-h-11 flex-1 border border-rule-strong bg-white px-3 text-base" />
        <button type="submit" className="min-h-11 bg-accent px-5 font-semibold text-white hover:bg-[#172f73]">
          Search
        </button>
      </Form>
      <div className="mt-8" aria-live="polite">
        {query.length < 2 ? (
          <p className="text-muted">Enter at least two letters.</p>
        ) : hits.length === 0 ? (
          <p className="text-muted">
            No pages match "{query}". Try a shorter word, or browse the{" "}
            <Link to="/sitemap" className="link">
              sitemap
            </Link>
            .
          </p>
        ) : (
          <>
            <p className="mb-4 text-sm text-muted">
              {hits.length} {hits.length === 1 ? "result" : "results"} for "{query}"
            </p>
            <ul>
              {hits.map((h) => (
                <li key={h.path} className="border-b border-rule py-4 first:pt-0 last:border-b-0">
                  <p className="mb-1 text-sm text-muted">{h.section}</p>
                  <Link to={h.path} className="font-semibold text-accent hover:underline" prefetch="intent">
                    {h.title}
                  </Link>
                  <p className="mt-1 leading-relaxed text-muted">{h.summary}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
