/**
 * Single source of truth for the site's pages and navigation.
 * The header, mobile menu, sitemap, search index and sitemap.xml all read from here.
 */

export const SITE = {
  name: "Chetty & Son",
  legalName: "Chetty & Son, Inc.",
  founded: 1970,
  foundedRoman: "MCMLXX",
  description:
    "Chetty & Son is a family-managed holding company and fund manager, founded in 1970, that owns operating businesses and manages long-term investment funds.",
  emailDomain: "chettyandson.example",
} as const;

export const email = (box: string) => `${box}@${SITE.emailDomain}`;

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

  // Company
  about: p("/about", "About Us", "How Chetty & Son began in 1970 and how the firm is organised today.", ["history", "founder", "family"]),
  people: p("/people", "Our People", "The officers who run the corporate office.", ["leadership", "management", "chairman", "ceo"]),
  philosophy: p("/philosophy", "Investment Philosophy", "The principles that decide what we buy, what we pay and how long we hold.", ["value", "margin of safety", "principles"]),
  research: p("/research", "Global Research", "How our research team works: written theses, tracked forecasts and field data.", ["analysts", "forecasts", "alternative data"]),
  technology: p("/technology", "Our Technology", "The in-house systems we use to manage portfolios, risk and trade records.", ["systems", "risk", "orders"]),
  citizenship: p("/citizenship", "Corporate Citizenship", "Our debt counselling programme, community work and environmental practices.", ["csr", "community", "sustainability", "debt counselling"]),
  concierge: p("/concierge", "Concierge Services", "Travel, household and logistics support for private clients.", ["private clients", "travel"]),
  media: p("/media", "Media Room", "Press releases and media contacts.", ["press", "news", "journalists"]),
  careers: p("/careers", "Careers", "Working at Chetty & Son and how to apply.", ["jobs", "hiring", "internship"]),
  contact: p("/contact", "Contact Us", "Write to the right team, find an office or raise a grievance.", ["email", "grievance", "complaint", "address"]),
  offices: p("/offices", "Global Offices", "Our six offices, from New York to Sydney.", ["locations", "new york", "london", "mumbai", "singapore", "dubai", "sydney"]),
  exchangeAccess: p("/exchange-access", "Exchange Access", "The exchanges on which we trade and how we reach them.", ["exchanges", "brokers", "market access"]),
  latam: p("/regions/latin-america", "Latin America", "Our investment activity in Latin America.", ["brazil", "b3"]),
  emea: p("/regions/emea", "Europe, Middle East & Africa", "Our London and Dubai offices and their coverage.", ["london", "dubai", "europe"]),
  apac: p("/regions/asia-pacific", "Asia-Pacific", "Our Mumbai, Singapore and Sydney offices and their coverage.", ["india", "singapore", "australia"]),

  // Investments
  companies: p("/companies", "Operating Companies", "The four businesses Chetty & Son owns and how they are run.", ["subsidiaries", "insurance", "rail", "power", "manufacturing"]),
  equity: p("/equity-investments", "Equity Investments", "The asset classes our investment team buys and how each is used.", ["stocks", "bonds", "derivatives", "asset classes"]),
  funds: p("/funds", "Mutual Funds", "Six funds managed by our US and Indian asset management companies.", ["fund", "nav", "fact sheet", "elss"]),
  familyTrust: p("/family-trust", "Family Trust & Estate", "Trust creation, estate settlement and succession planning for families.", ["trust", "estate", "succession", "will"]),
  ventures: p("/ventures", "Venture Capital", "Chetty & Son Ventures invests in early-stage engineering companies.", ["startups", "seed", "founders"]),
  privateBanking: p("/private-banking", "Private Banking", "Deposits, lending, payments and reporting for existing private clients.", ["bank", "deposits", "lending", "cards"]),

  // Investor relations
  investors: p("/investors", "Investor Relations", "Reports, letters, filings and shareholder services.", ["shareholders", "ir"]),
  reports: p("/investors/reports", "Annual & Interim Reports", "Annual and interim reports, and how to request a copy.", ["annual report", "results"]),
  letters: p("/investors/letters", "Letters to Shareholders", "The Chairman's annual letters to shareholders.", ["chairman", "letter"]),
  secFilings: p("/investors/sec-filings", "SEC Filings", "The reports Chetty & Son, Inc. files with the US Securities and Exchange Commission.", ["10-k", "10-q", "8-k", "proxy", "edgar"]),
  annualMeeting: p("/investors/annual-meeting", "Annual Meeting Information", "Date, format and materials for the 2027 Annual Meeting of Shareholders.", ["agm", "proxy", "vote"]),
  stock: p("/investors/stock", "Common Stock Information", "Our two share classes, their voting rights and the registrar.", ["class a", "class b", "registrar", "dividend"]),
  navDividends: p("/investors/nav-dividends", "NAV & Dividends", "Recent net asset values and distributions for each fund.", ["nav", "dividend", "distribution"]),
  subscribe: p("/investors/subscribe", "Subscription Center", "Choose which announcements and publications we email to you.", ["email alerts", "newsletter", "subscribe"]),

  // Markets
  markets: p("/markets", "Market Conduct", "The rules we follow when we trade: best execution, surveillance and limits.", ["compliance", "regulation", "conduct"]),
  cme: p("/markets/cme", "CME", "The Chicago Mercantile Exchange and the contracts we trade there.", ["chicago", "futures", "sofr", "e-mini"]),
  cbot: p("/markets/cbot", "CBOT", "The Chicago Board of Trade and the contracts we trade there.", ["treasury futures", "grains", "corn", "soybeans"]),
  nymex: p("/markets/nymex", "NYMEX", "The New York Mercantile Exchange and the contracts we trade there.", ["crude oil", "wti", "natural gas"]),
  comex: p("/markets/comex", "COMEX", "The Commodity Exchange and the contracts we trade there.", ["gold", "silver", "copper"]),

  // Education
  education: p("/education", "Education", "Courses, events and reference material from our research team.", ["learning", "courses"]),
  courses: p("/education/courses", "Courses & Lessons", "Self-paced courses on markets, valuation and risk.", ["course", "lesson"]),
  events: p("/education/events", "Events & Webinars", "Upcoming talks by our research and investment staff.", ["webinar", "event", "talk"]),
  academic: p("/education/academic", "Academic Resources", "Reading lists and our own working papers.", ["papers", "reading list"]),
  futures: p("/education/futures-fundamentals", "Futures Fundamentals", "What a futures contract is and how margin, hedging and clearing work.", ["futures", "margin", "hedging", "clearing"]),
  simulator: p("/education/simulator", "Trading Simulator", "The paper-trading exercise used in our courses.", ["paper trading", "practice"]),
  tools: p("/education/tools", "Analytic & Trading Tools", "Calculators and worksheets we use in teaching.", ["calculator", "worksheet"]),
  challenge: p("/education/challenge", "Trading Challenge", "Our annual investment case competition for university students.", ["competition", "students"]),
  commentary: p("/insights/market-commentary", "Market Commentary", "Notes on how we read market moves as long-term investors.", ["commentary", "markets", "volatility"]),
  alerts: p("/education/alerts", "Price Action Alerts", "Email notes when a market we cover moves sharply.", ["alerts", "email"]),
  videos: p("/education/videos", "Video Archive", "Recordings of past talks.", ["video", "recording"]),
  podcasts: p("/education/podcasts", "Podcasts", "Audio conversations with our research and investment staff.", ["podcast", "audio"]),

  // Insights
  insights: p("/insights", "Insights", "Research notes and commentary from our investment team.", ["research", "analysis"]),
  economicResearch: p("/insights/economic-research", "Economic Research", "Notes on growth, inflation and interest rates.", ["macro", "gdp", "inflation"]),
  productAnalysis: p("/insights/product-analysis", "Product Analysis", "How specific instruments behave and how we use them.", ["options", "bonds", "volatility"]),
  tradePolicy: p("/insights/trade-and-geopolitics", "Trade & Geopolitics", "How tariffs and trade agreements reach company earnings.", ["tariffs", "trade", "geopolitics"]),
  esg: p("/insights/esg", "ESG & Sustainable Investing", "How we assess environmental, social and governance risks.", ["esg", "sustainability", "governance", "green bonds"]),
  digitalAssets: p("/insights/digital-assets", "Cryptocurrencies", "Our view of digital assets as a long-term investor.", ["bitcoin", "crypto", "digital assets"]),
  calendar: p("/insights/calendar", "Economic Release Calendar", "The regular economic releases we follow and where each is published.", ["cpi", "fomc", "rbi", "release dates"]),
  ourName: p("/insights/our-name", "Our Name and Reputation", "What the Chetty & Son name stands for and how to check that a message is really from us.", ["brand", "fraud", "scam", "verify"]),
  publications: p("/publications", "Publications", "The Quarterly Review, The Global Ledger and The Chetty Compendium.", ["press", "journal", "newsletter", "books"]),

  // Reference
  reference: p("/reference", "Reference", "Fees, holidays, policies and other reference material.", ["reference"]),
  fees: p("/reference/fees", "Fees", "Expense ratios, minimums and exit loads for each fund.", ["expense ratio", "exit load", "charges"]),
  howToInvest: p("/reference/how-to-invest", "Find a Broker", "How to invest in our funds through a registered intermediary.", ["broker", "distributor", "invest", "kyc"]),
  holidays: p("/reference/holidays", "Holiday & Trading Hours", "Regular trading hours for six exchanges and this year's NYSE holidays.", ["holidays", "trading hours", "nyse"]),
  memberships: p("/reference/memberships", "Membership", "Our regulatory registrations, and how we reach exchanges without being a member of one.", ["membership", "registration", "clearing"]),
  toolsResources: p("/reference/tools", "Tools & Resources", "Public tools for checking intermediaries and reading filings.", ["edgar", "sebi", "verify"]),
  policies: p("/reference/policies", "Rulebooks", "Summaries of the internal policies that govern our investment staff.", ["policy", "code of ethics", "proxy voting"]),
  filings: p("/reference/filings", "Rule Filings", "The regulatory filings our advisers and funds make, and what each contains.", ["form adv", "13f", "n-port"]),
  notices: p("/reference/notices", "Notices", "Notices to fund investors.", ["notice", "investors"]),
  guidance: p("/reference/guidance", "Regulatory Guidance", "Plain guidance on KYC, nominations and verifying who you deal with.", ["kyc", "nomination", "guidance"]),
  positionLimits: p("/reference/position-limits", "Position Limits", "How exchange and regulatory position limits apply to our derivatives trading.", ["position limits", "cftc", "derivatives"]),
  registrar: p("/reference/registrar-advisories", "Registrar's Advisories", "Advisories from our registrar and transfer agent.", ["registrar", "transfer agent", "rta"]),

  // Footer
  disclaimer: p("/legal/disclaimer", "Disclaimer", "Limits on how the information on this site may be used.", ["legal"]),
  privacy: p("/legal/privacy", "Privacy Policy", "What this site collects through its forms and how long it is kept.", ["privacy", "data", "gdpr"]),
  terms: p("/legal/terms", "Terms of Use", "The terms that apply when you use this site.", ["terms", "legal"]),
  cookies: p("/legal/cookies", "Cookie Notice", "This site does not set cookies.", ["cookies"]),
  dataTerms: p("/legal/data-terms", "Data Terms of Use", "Where the market data on this site comes from and how it may be used.", ["market data", "twelve data"]),
  modernSlavery: p("/legal/modern-slavery", "Modern Slavery Act", "Our statement under section 54 of the UK Modern Slavery Act 2015.", ["modern slavery", "supply chain"]),
  sitemap: p("/sitemap", "Sitemap", "Every page on this site.", ["pages", "index"]),
  feedback: p("/feedback", "Feedback", "Tell us what to fix or improve on this site.", ["feedback", "suggestion"]),
  security: p("/security", "Report a Security Concern", "Report a vulnerability in this site.", ["vulnerability", "security", "disclosure"]),
  settings: p("/settings", "Settings", "How dates, times and figures are shown on this site.", ["settings", "time zone", "currency"]),
} satisfies Record<string, Page>;

export const NAV: NavGroup[] = [
  {
    label: "Company",
    path: PAGES.about.path,
    columns: [
      {
        heading: "Company",
        pages: [PAGES.about, PAGES.people, PAGES.philosophy, PAGES.research, PAGES.technology, PAGES.citizenship, PAGES.concierge, PAGES.media, PAGES.careers, PAGES.contact],
      },
      {
        heading: "Global Presence",
        pages: [PAGES.offices, PAGES.exchangeAccess, PAGES.latam, PAGES.emea, PAGES.apac],
      },
    ],
  },
  {
    label: "Our Investments",
    path: PAGES.companies.path,
    columns: [
      {
        heading: "Our Investments",
        pages: [PAGES.companies, PAGES.equity, PAGES.funds, PAGES.familyTrust, PAGES.ventures, PAGES.privateBanking],
      },
    ],
  },
  {
    label: "Investor Relations",
    path: PAGES.investors.path,
    columns: [
      {
        heading: "Investor Relations",
        pages: [PAGES.investors, PAGES.reports, PAGES.letters, PAGES.secFilings, PAGES.annualMeeting, PAGES.stock, PAGES.navDividends, PAGES.subscribe],
      },
    ],
  },
  {
    label: "Markets",
    path: PAGES.markets.path,
    columns: [
      { heading: "Market Conduct", pages: [PAGES.markets] },
      { heading: "Exchanges We Trade", pages: [PAGES.cme, PAGES.cbot, PAGES.nymex, PAGES.comex] },
    ],
  },
  {
    label: "Education",
    path: PAGES.education.path,
    columns: [
      { heading: "Learn", pages: [PAGES.courses, PAGES.events, PAGES.academic, PAGES.futures] },
      { heading: "Practice", pages: [PAGES.simulator, PAGES.tools, PAGES.challenge] },
      { heading: "Follow the Markets", pages: [PAGES.commentary, PAGES.alerts, PAGES.videos, PAGES.podcasts] },
    ],
  },
  {
    label: "Insights",
    path: PAGES.insights.path,
    columns: [
      {
        heading: "Insights",
        pages: [PAGES.economicResearch, PAGES.productAnalysis, PAGES.commentary, PAGES.tradePolicy, PAGES.esg, PAGES.digitalAssets, PAGES.calendar, PAGES.ourName],
      },
      { heading: "The C&S Press", pages: [PAGES.publications] },
    ],
  },
  {
    label: "Reference",
    path: PAGES.reference.path,
    columns: [
      { heading: "Resources", pages: [PAGES.fees, PAGES.howToInvest, PAGES.holidays, PAGES.memberships, PAGES.toolsResources] },
      { heading: "Rules & Notices", pages: [PAGES.policies, PAGES.filings, PAGES.notices, PAGES.guidance, PAGES.positionLimits, PAGES.registrar] },
    ],
  },
];

export const FOOTER_LINKS: Page[] = [
  PAGES.disclaimer,
  PAGES.privacy,
  PAGES.terms,
  PAGES.cookies,
  PAGES.dataTerms,
  PAGES.modernSlavery,
  PAGES.sitemap,
  PAGES.feedback,
  PAGES.security,
  PAGES.settings,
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
  const full = page.path === "/" ? `${SITE.name}, est. ${SITE.founded}` : `${title} | ${SITE.name}`;
  return [
    { title: full },
    { name: "description", content: page.summary },
    { property: "og:title", content: full },
    { property: "og:description", content: page.summary },
    { property: "og:type", content: "website" },
  ];
}
