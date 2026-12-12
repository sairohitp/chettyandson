import { search } from "~/lib/search";
import type { ClientLoaderFunctionArgs } from "react-router";

export { default, meta } from "~/pages/search";

/** GitHub Pages build: there is no server, so the index is shipped to the browser and searched there. */
export function clientLoader({ request }: ClientLoaderFunctionArgs) {
  const query = (new URL(request.url).searchParams.get("q") ?? "").trim().slice(0, 100);
  return { query, hits: query.length >= 2 ? search(query) : [] };
}
clientLoader.hydrate = true as const;

export function HydrateFallback() {
  return <p className="mx-auto max-w-read text-muted">Loading search</p>;
}
