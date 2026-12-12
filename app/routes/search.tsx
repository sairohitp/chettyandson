import { search } from "~/lib/search";
import type { Route } from "./+types/search";

export { default, meta } from "~/pages/search";

/** Full site: the index lives on the server. */
export function loader({ request }: Route.LoaderArgs) {
  const query = (new URL(request.url).searchParams.get("q") ?? "").trim().slice(0, 100);
  return { query, hits: query.length >= 2 ? search(query) : [] };
}
