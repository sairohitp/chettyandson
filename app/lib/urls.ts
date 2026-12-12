// Relative imports only: react-router.config.ts loads this file for the GitHub Pages build, where the ~ alias is not available.
import { companies } from "../content/companies";
import { funds } from "../content/funds";
import { articles } from "../content/insights";
import { letters } from "../content/letters";
import { PAGES } from "./site";

/** Every public URL path on the site, for sitemap.xml and the link tests. */
export function allPaths(): string[] {
  const pages = Object.values(PAGES)
    .map((p) => p.path)
    .filter((p) => p !== "/search");
  return [
    ...pages,
    ...funds.map((f) => `/funds/${f.id}`),
    ...companies.map((c) => `/companies/${c.id}`),
    ...articles.map((a) => `/insights/articles/${a.id}`),
    ...letters.map((l) => `/investors/letters/${l.year}`),
  ];
}
