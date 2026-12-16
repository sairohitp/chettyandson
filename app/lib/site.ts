/**
 * Single source of truth for the site's pages and navigation.
 * The header, mobile menu, sitemap, search index and sitemap.xml all read from here.
 * Facts that only the firm can confirm (legal name, registrations, people, addresses) live in content/firm.ts.
 */

export const SITE = {
  name: "Chetty & Son",
  description:
    "Chetty & Son is an Indian investment bank and financial-services group headquartered in Mumbai, advising and financing companies, institutions, governments and families in India and international markets.",
} as const;

export type Page = {
  path: string;
  title: string;
  /** One sentence used for meta descriptions, menus and search results. */
  summary: string;
  keywords?: string[];
};

export type NavColumn = { heading: string; pages: Page[] };
export type NavGroup = { label: string; path: string; columns: NavColumn[] };

const p = (path: string, title: string, summary: string, keywords: string[] = []): Page => ({
  path,
  title,
  summary,
  keywords,
});

export const PAGES = {
  home: p("/", "Home", SITE.description),
  search: p("/search", "Search", "Search the Chetty & Son website."),

  // What we do
  whatWeDo: p("/what-we-do", "What We Do", "Investment banking, markets, banking and advisory under one firm.", ["services", "businesses"]),
  investmentBanking: p("/investment-banking", "Investment Banking", "Advice on mergers, acquisitions and capital raising for companies, sponsors and governments.", ["ib", "corporate finance"]),
  mergers: p("/investment-banking/mergers-and-acquisitions", "Mergers & Acquisitions", "Buy-side, sell-side, takeover, defence and restructuring advice.", ["m&a", "takeover", "open offer", "divestiture", "restructuring"]),
  ecm: p("/investment-banking/equity-capital-markets", "Equity Capital Markets", "IPOs, QIPs, rights issues, block trades and the roadshows that sell them.", ["ipo", "qip", "underwriting", "roadshow", "listing", "ofs"]),
  dcm: p("/investment-banking/debt-capital-markets", "Debt Capital Markets", "Bonds, loans, leveraged and acquisition finance, and securitisation.", ["bonds", "ncd", "leveraged finance", "syndicated loans", "securitisation"]),
  markets: p("/global-markets", "Global Markets", "Sales, trading and financing across equities, fixed income, currencies and commodities.", ["sales and trading", "s&t"]),
  equities: p("/global-markets/equities", "Equities", "Cash equities, derivatives, electronic and program trading, and block execution.", ["cash equities", "derivatives", "f&o", "algorithmic trading"]),
  ficc: p("/global-markets/fixed-income-currencies-commodities", "Fixed Income, Currencies & Commodities", "Government and corporate bonds, rates, foreign exchange and commodities.", ["ficc", "rates", "fx", "forex", "gsec", "credit"]),
  prime: p("/global-markets/prime-services", "Prime Services", "Financing, clearing, securities lending and capital introduction for hedge funds.", ["hedge funds", "prime brokerage", "securities lending"]),
  broking: p("/global-markets/securities-broking", "Securities Broking", "Stock broking for institutions and individuals, with research and execution.", ["stock broking", "brokerage", "demat"]),
  research: p("/research", "Research", "Company, sector, economic and strategy research for institutional clients.", ["equity research", "economics", "analysts"]),
  banking: p("/banking", "Banking", "Consumer, commercial and transaction banking, and securities services.", ["bank"]),
  consumerBanking: p("/banking/consumer", "Consumer Banking", "Accounts, cards, loans and investing in one app.", ["savings account", "cards", "loans", "retail"]),
  commercialBanking: p("/banking/commercial-and-transaction", "Commercial & Transaction Banking", "Cash management, payments, trade finance, liquidity and working capital for businesses.", ["cash management", "trade finance", "payments", "treasury"]),
  securitiesServices: p("/banking/securities-services", "Securities Services", "Custody, fund services, clearing and corporate trust for institutions.", ["custody", "fund administration", "clearing", "depository"]),
  advisory: p("/advisory", "Strategy & Advisory", "Strategy, performance improvement, M&A integration, and digital and AI build for leadership teams.", ["consulting", "strategy", "transformation", "ai"]),
  institute: p("/advisory/institute", "Chetty & Son Institute", "Our research institute on Indian business, capital and policy.", ["think tank", "thought leadership"]),

  // Wealth & investing
  wealth: p("/wealth-management", "Wealth Management", "Private wealth management for individuals and families, from first portfolio to next generation.", ["pwm", "hnwi", "uhnwi"]),
  privateBanking: p("/wealth-management/private-banking", "Private Banking", "Lending, deposits and banking arranged around a family's balance sheet.", ["lombard", "loan against securities"]),
  familyOffice: p("/wealth-management/family-office", "Family Office Services", "Governance, succession, philanthropy, reporting and concierge for families.", ["family office", "succession", "philanthropy", "concierge", "trust"]),
  assetManagement: p("/asset-management", "Asset Management", "Equity, fixed income, multi-asset and quantitative portfolios for institutions and individuals.", ["funds", "portfolio management", "pms", "quant"]),
  privateMarkets: p("/private-markets", "Private Markets", "Private equity, private credit, real assets and venture investing.", ["alternatives", "aif"]),
  privateEquity: p("/private-markets/private-equity", "Private Equity", "Control and growth investments in Indian companies, with operating support.", ["buyout", "growth equity", "pe", "venture"]),
  privateCredit: p("/private-markets/private-credit", "Private Credit", "Direct lending, structured credit and special situations.", ["direct lending", "special situations", "distressed"]),
  realAssets: p("/private-markets/real-assets", "Real Assets", "Real estate, infrastructure and agricultural assets.", ["real estate", "infrastructure", "agriculture", "vineyards"]),

  // Platforms
  platforms: p("/platforms", "Platforms", "The technology our clients use to see markets, move money and run their businesses with us.", ["technology", "digital"]),
  terminal: p("/platforms/terminal", "C&S Terminal", "Real-time market data, analytics, news and messaging on one desktop.", ["terminal", "market data", "analytics"]),
  portal: p("/platforms/markets-portal", "C&S Markets", "Research, pricing, analytics and execution for institutional clients, on the web and by API.", ["api", "execution", "pricing", "portal"]),
  treasury: p("/platforms/treasury", "C&S Treasury", "One portal for a company's accounts, payments, liquidity and trade.", ["cash management", "corporate banking portal", "payments"]),
  ledger: p("/platforms/ledger", "C&S Ledger", "Programmable settlement and tokenised assets for institutions.", ["blockchain", "tokenisation", "settlement", "digital assets"]),
  assist: p("/platforms/assist", "C&S Assist", "An AI assistant for clients and the people who serve them.", ["ai", "assistant", "chatbot"]),
  equityPlans: p("/platforms/equity-plans", "C&S Equity Plans", "Employee stock option and equity plan administration for companies and their people.", ["esop", "stock options", "equity compensation"]),

  // Insights
  insights: p("/insights", "Insights", "Explainers and perspectives from across the firm."),
  capitalMarketsInsights: p("/insights/capital-markets", "Capital Markets", "How deals, listings and takeovers work in India."),
  privateCapitalInsights: p("/insights/private-capital", "Private Capital", "Private credit and co-investment explained."),
  wealthInsights: p("/insights/wealth-and-family", "Wealth & Family", "Family offices, succession and long-term wealth."),
  press: p("/publications", "The C&S Press", "The Quarterly Review, The Global Ledger and The Chetty Compendium: our print publications.", ["publications", "journal", "newspaper", "encyclopedia", "print", "quarterly review", "global ledger", "compendium"]),
  subscribe: p("/subscribe", "Email Updates", "Choose which insights and announcements we send you.", ["newsletter", "subscribe"]),

  // About
  about: p("/about", "About Us", "Who we are, what we do and where we work.", ["firm", "overview"]),
  governance: p("/about/governance", "Ownership & Governance", "How the firm is owned, governed and makes investment decisions.", ["investment committee", "cio", "family office", "leadership"]),
  presence: p("/about/presence", "Where We Work", "Headquarters in Mumbai, hubs in Bengaluru and Delhi, and international reach through New York, London, Dubai, Singapore and Sydney.", ["offices", "locations", "mumbai", "bengaluru", "delhi", "new york", "london", "dubai", "singapore", "sydney"]),
  citizenship: p("/about/corporate-citizenship", "Corporate Citizenship", "Our debt resolution initiative, sustainability, and community engagement.", ["csr", "debt resolution", "sustainability", "philanthropy", "volunteering", "ngo"]),
  letters: p("/about/letters", "Letters to Shareholders", "The Chairman's letters on how the firm manages capital.", ["chairman", "shareholders", "a. chetty", "stewardship"]),
  careers: p("/careers", "Careers", "Analyst, associate and experienced roles across the firm.", ["jobs", "internship", "graduate"]),
  newsroom: p("/newsroom", "Newsroom", "Announcements and contacts for journalists.", ["media", "press"]),
  contact: p("/contact", "Contact Us", "Write to the right team, and how we handle what you send.", ["email", "enquiry"]),
  tradingHours: p("/trading-hours", "Trading Hours", "Regular sessions of the exchanges we cover, and NYSE holidays.", ["holidays", "market hours", "nse", "nyse"]),

  // Legal and regulatory
  regulatory: p("/legal/regulatory-disclosures", "Regulatory Disclosures", "Our regulated entities and their registrations.", ["sebi", "registration", "rbi"]),
  grievance: p("/legal/grievance-redressal", "Grievance Redressal", "How to raise a complaint, and how to escalate it to SEBI.", ["complaint", "scores", "odr", "escalation"]),
  disclaimer: p("/legal/disclaimer", "Disclaimer", "The limits of the information on this website."),
  privacy: p("/legal/privacy", "Privacy Policy", "What this website collects, why, and how long it is kept.", ["data protection", "dpdp"]),
  terms: p("/legal/terms", "Terms of Use", "The terms that apply when you use this website."),
  cookies: p("/legal/cookies", "Cookie Notice", "This website sets no cookies."),
  marketData: p("/legal/market-data", "Market Data Terms", "Where our quotes come from and how they may be used.", ["quotes", "yahoo finance", "prices"]),
  sitemap: p("/sitemap", "Sitemap", "Every page on this website."),
  feedback: p("/feedback", "Feedback", "Tell us what works on this website and what does not."),
  security: p("/security", "Report a Security Concern", "Report a vulnerability or a website or message impersonating us.", ["phishing", "fraud", "vulnerability"]),
} satisfies Record<string, Page>;

export const NAV: NavGroup[] = [
  {
    label: "What We Do",
    path: PAGES.whatWeDo.path,
    columns: [
      { heading: "Investment Banking", pages: [PAGES.investmentBanking, PAGES.mergers, PAGES.ecm, PAGES.dcm] },
      { heading: "Markets", pages: [PAGES.markets, PAGES.equities, PAGES.ficc, PAGES.prime, PAGES.broking, PAGES.research] },
      { heading: "Banking", pages: [PAGES.banking, PAGES.consumerBanking, PAGES.commercialBanking, PAGES.securitiesServices] },
      { heading: "Advisory", pages: [PAGES.advisory, PAGES.institute] },
    ],
  },
  {
    label: "Wealth & Investing",
    path: PAGES.wealth.path,
    columns: [
      { heading: "Wealth", pages: [PAGES.wealth, PAGES.privateBanking, PAGES.familyOffice] },
      { heading: "Investing", pages: [PAGES.assetManagement, PAGES.privateMarkets, PAGES.privateEquity, PAGES.privateCredit, PAGES.realAssets] },
    ],
  },
  {
    label: "Platforms",
    path: PAGES.platforms.path,
    columns: [{ heading: "Platforms", pages: [PAGES.terminal, PAGES.portal, PAGES.treasury, PAGES.ledger, PAGES.assist, PAGES.equityPlans] }],
  },
  {
    label: "Insights",
    path: PAGES.insights.path,
    columns: [
      { heading: "Insights", pages: [PAGES.capitalMarketsInsights, PAGES.privateCapitalInsights, PAGES.wealthInsights, PAGES.institute, PAGES.subscribe] },
      { heading: "The C&S Press", pages: [PAGES.press] },
    ],
  },
  {
    label: "About",
    path: PAGES.about.path,
    columns: [
      { heading: "The Firm", pages: [PAGES.about, PAGES.governance, PAGES.letters, PAGES.citizenship, PAGES.presence, PAGES.careers, PAGES.newsroom, PAGES.contact] },
      { heading: "Clients", pages: [PAGES.tradingHours, PAGES.regulatory, PAGES.grievance] },
    ],
  },
];

export const FOOTER_LINKS: Page[] = [
  PAGES.regulatory,
  PAGES.grievance,
  PAGES.disclaimer,
  PAGES.privacy,
  PAGES.terms,
  PAGES.cookies,
  PAGES.marketData,
  PAGES.sitemap,
  PAGES.feedback,
  PAGES.security,
];

const ALL_PAGES: Page[] = Object.values(PAGES);

export const pageByPath = (path: string): Page | undefined => ALL_PAGES.find((pg) => pg.path === path);

/** The menu group a path belongs to, used for breadcrumbs. Matches the longest page path that prefixes it. */
export function groupFor(path: string): NavGroup | undefined {
  return NAV.find((g) => g.path === path || g.columns.some((c) => c.pages.some((pg) => pg.path === path))) ??
    NAV.find((g) => path.startsWith(`${g.path}/`));
}

export function trailFor(path: string, title: string) {
  const group = groupFor(path);
  const trail: { label: string; to?: string }[] = [{ label: "Home", to: "/" }];
  if (group && group.path !== path) trail.push({ label: group.label, to: group.path });
  trail.push({ label: title });
  return trail;
}

/** Builds the `meta` export for a route from its page entry. */
export function pageMeta(page: Page, title = page.title) {
  const full = page.path === "/" ? `${SITE.name} | Investment Banking, Markets and Wealth Management` : `${title} | ${SITE.name}`;
  return [
    { title: full },
    { name: "description", content: page.summary },
    { property: "og:title", content: full },
    { property: "og:description", content: page.summary },
    { property: "og:type", content: "website" },
  ];
}
