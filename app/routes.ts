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

  // What we do
  doc("what-we-do"),
  doc("investment-banking"),
  doc("investment-banking/mergers-and-acquisitions"),
  doc("investment-banking/equity-capital-markets"),
  doc("investment-banking/debt-capital-markets"),
  doc("global-markets"),
  doc("global-markets/equities"),
  doc("global-markets/fixed-income-currencies-commodities"),
  doc("global-markets/prime-services"),
  doc("global-markets/securities-broking"),
  doc("research"),
  doc("banking"),
  doc("banking/consumer"),
  doc("banking/commercial-and-transaction"),
  doc("banking/securities-services"),
  doc("advisory"),
  doc("advisory/institute"),

  // Wealth and investing
  doc("wealth-management"),
  doc("wealth-management/private-banking"),
  doc("wealth-management/family-office"),
  doc("asset-management"),
  doc("private-markets"),
  doc("private-markets/private-equity"),
  doc("private-markets/private-credit"),
  doc("private-markets/real-assets"),

  doc("wealth-management/concierge"),
  doc("wealth-management/family-trust"),
  doc("private-markets/venture-capital"),

  // Our investments and investor relations
  doc("investments"),
  doc("investments/operating-companies"),
  doc("investments/operating-companies/:company"),
  doc("investments/equity-investments"),
  doc("investments/mutual-funds"),
  doc("investments/mutual-funds/:fund"),
  doc("investor-relations"),
  doc("investor-relations/reports"),
  doc("investor-relations/sec-filings"),
  doc("investor-relations/annual-meeting"),
  doc("investor-relations/common-stock"),
  doc("investor-relations/nav-and-dividends"),
  doc("investor-relations/news"),
  doc("investor-relations/downloads"),

  // Markets, education and reference
  doc("markets"),
  doc("markets/:exchange"),
  doc("education"),
  doc("education/:topic"),
  doc("reference"),
  doc("reference/:topic"),

  // Platforms
  doc("platforms"),
  doc("platforms/:platform"),

  // Insights
  route("insights", "routes/insights.tsx"),
  route("insights/articles/:id", "routes/article.tsx"),
  route("insights/:category", "routes/insight-category.tsx"),
  route("publications", "routes/publications.tsx"),
  form("subscribe"),

  // About
  doc("about"),
  doc("about/governance"),
  route("about/letters", "routes/letters.tsx"),
  route("about/corporate-citizenship", "routes/corporate-citizenship.tsx"),
  doc("about/presence"),
  doc("about/our-people"),
  doc("about/investment-philosophy"),
  doc("about/global-research"),
  doc("about/technology"),
  doc("about/global-offices"),
  doc("about/partner-exchanges"),
  doc("about/international/:region"),
  doc("about/media-room"),
  doc("about/sustainability"),
  doc("settings"),
  doc("careers"),
  doc("newsroom"),
  form("contact"),
  route("trading-hours", "routes/holidays.tsx"),

  // Footer pages
  doc("legal/:slug"),
  route("sitemap", "routes/sitemap.tsx"),
  form("feedback"),
  form("security"),

  // Machine-readable
  route("sitemap.xml", "routes/sitemap-xml.ts"),
  // robots.txt only works at a domain root, which a GitHub Pages project site is not.
  ...(STATIC_SITE ? [] : [route("robots.txt", "routes/robots-txt.ts")]),

  route("*", STATIC_SITE ? "routes/not-found-static.tsx" : "routes/not-found.tsx"),
] satisfies RouteConfig;
