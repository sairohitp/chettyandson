import { type RouteConfig, index, route } from "@react-router/dev/routes";

/** A plain content page from app/content/docs, rendered by routes/doc.tsx. Each needs a unique route id. */
const doc = (path: string) => route(path, "routes/doc.tsx", { id: `doc/${path}` });

export default [
  index("routes/home.tsx"),
  route("search", "routes/search.tsx"),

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
  route("contact", "routes/contact.tsx"),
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
  route("investors/subscribe", "routes/subscribe.tsx"),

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
  route("feedback", "routes/feedback.tsx"),
  route("security", "routes/security.tsx"),
  doc("settings"),

  // Machine-readable
  route("sitemap.xml", "routes/sitemap-xml.ts"),
  route("robots.txt", "routes/robots-txt.ts"),

  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
