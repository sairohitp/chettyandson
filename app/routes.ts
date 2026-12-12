import { type RouteConfig, index, route } from "@react-router/dev/routes";

// This file is read by the build in Node; the app's tsconfig has browser and Workers types only.
declare const process: { env: Record<string, string | undefined> };

/** The GitHub Pages build has no server: forms render without their action, search runs in the browser. */
const STATIC_SITE = process.env.VITE_STATIC_SITE === "true";
const form = (path: string) => route(path, STATIC_SITE ? `pages/${path.split("/").pop()}.tsx` : `routes/${path.split("/").pop()}.tsx`);

/** A plain content page from app/content/docs, rendered by routes/doc.tsx. Each needs a unique route id. */
const doc = (path: string) => route(path, "routes/doc.tsx", { id: `doc/${path}` });

export default [
  index("routes/home.tsx"),
  route("search", STATIC_SITE ? "routes/search-static.tsx" : "routes/search.tsx"),

  // Company and global presence
  doc("about"),
  doc("people"),
  doc("philosophy"),
  doc("research"),
  doc("technology"),
  doc("citizenship"),
  doc("concierge"),
  doc("media"),
  doc("careers"),
  form("contact"),
  doc("offices"),
  doc("exchange-access"),
  doc("regions/:region"),

  // Investments
  route("companies", "routes/companies.tsx"),
  route("companies/:id", "routes/company.tsx"),
  doc("equity-investments"),
  route("funds", "routes/funds.tsx"),
  route("funds/:id", "routes/fund.tsx"),
  doc("family-trust"),
  doc("ventures"),
  doc("private-banking"),

  // Investor relations
  doc("investors"),
  doc("investors/reports"),
  route("investors/letters", "routes/letters.tsx"),
  route("investors/letters/:year", "routes/letter.tsx"),
  doc("investors/sec-filings"),
  doc("investors/annual-meeting"),
  doc("investors/stock"),
  route("investors/nav-dividends", "routes/nav-dividends.tsx"),
  form("investors/subscribe"),

  // Markets
  doc("markets"),
  doc("markets/:exchange"),

  // Education
  doc("education"),
  doc("education/:topic"),

  // Insights
  route("insights", "routes/insights.tsx"),
  doc("insights/calendar"),
  doc("insights/our-name"),
  route("insights/articles/:id", "routes/article.tsx"),
  route("insights/:category", "routes/insight-category.tsx"),
  doc("publications"),

  // Reference
  doc("reference"),
  route("reference/fees", "routes/fees.tsx"),
  route("reference/holidays", "routes/holidays.tsx"),
  doc("reference/:topic"),

  // Footer pages
  doc("legal/:slug"),
  route("sitemap", "routes/sitemap.tsx"),
  form("feedback"),
  form("security"),
  doc("settings"),

  // Machine-readable
  route("sitemap.xml", "routes/sitemap-xml.ts"),
  // robots.txt only works at a domain root, which a GitHub Pages project site is not.
  ...(STATIC_SITE ? [] : [route("robots.txt", "routes/robots-txt.ts")]),

  route("*", STATIC_SITE ? "routes/not-found-static.tsx" : "routes/not-found.tsx"),
] satisfies RouteConfig;
