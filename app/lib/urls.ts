// Relative imports only: react-router.config.ts loads this file for the GitHub Pages build, where the ~ alias is not available.
import { articles } from "../content/insights";
import { allPages } from "./site";

/** Every public URL path on the site, for sitemap.xml and the link tests. */
export function allPaths(): string[] {
  const pages = allPages()
    .map((p) => p.path)
    .filter((p) => p !== "/search");
  return [
    ...pages,
    ...articles.map((a) => `/insights/articles/${a.id}`),
  ];
}
