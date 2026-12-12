import { PAGES_URL, STATIC_SITE } from "~/lib/target";
import { allPaths } from "~/lib/urls";
import type { Route } from "./+types/sitemap-xml";

export function loader({ request }: Route.LoaderArgs) {
  // Static pages are served from folders, so their addresses end in a slash.
  const urls = allPaths()
    .map((p) => (STATIC_SITE ? `${PAGES_URL}${p === "/" ? "/" : `${p}/`}` : `${new URL(request.url).origin}${p}`))
    .map((loc) => `  <url><loc>${loc}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
