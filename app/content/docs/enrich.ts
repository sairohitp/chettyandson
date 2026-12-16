import type { DocSection } from "../doc";

/**
 * Further sections for pages that were too short to be useful on their own. They are appended to each page's own
 * sections by content/docs/index.ts. Regulatory facts are stated only where they are settled rule (SEBI, RBI and the
 * exchanges); nothing here is a figure about the firm's own business.
 */
export const ENRICH: Record<string, DocSection[]> = {
  "/about": [
    {
      title: "Our heritage",
      blocks: [
        "Founded in 1970 by A. Chetty, our firm was built on a foundation of integrity, discipline, and a long-term perspective. For over five decades, we have served as steadfast stewards of our clients' capital, navigating market cycles with a consistent and principled approach. We believe successful investing is about owning pieces of wonderful businesses for long periods, a philosophy that remains the bedrock of our firm today.",
        { stats: [["1970", "Founded"], ["8", "Cities"], ["6", "Countries"], ["23/5", "Our trading day"]] },
      ],
    },
    {
      title: "The pillars of Chetty & Son",
      blocks: [
        {
          pages: [
            "/about/investment-philosophy",
            "/about/global-research",
            "/investments/equity-investments",
            "/about/technology",
            "/private-markets/venture-capital",
            "/wealth-management/family-trust",
            "/wealth-management/concierge",
            "/about/global-offices",
          ],
        },
      ],
    },
    {
      title: "Chetty & Son at a glance",
      blocks: [
        {
          facts: [
            ["Founded", "1970, by A. Chetty"],
            ["Headquarters", "Mumbai, India"],
            ["Regional hubs", "Bengaluru and Delhi"],
            ["International", "New York, London, Dubai, Singapore and Sydney"],
            ["Ownership", "The Chetty family, through its family office"],
            ["Leadership", "See [Our People](/about/our-people)"],
          ],
        },
      ],
    },
  ],

  "/banking": [
    {
      title: "Who we serve",
      blocks: [
        {
          points: [
            { title: "Individuals and families", icon: "users", text: "Savings, cards, loans and investing in one app. See [Consumer Banking](/banking/consumer)." },
            { title: "Businesses", icon: "building", text: "Accounts, payments, trade and working capital. See [Commercial & Transaction Banking](/banking/commercial-and-transaction)." },
            { title: "Institutions", icon: "landmark", text: "Custody, fund services and clearing. See [Securities Services](/banking/securities-services)." },
            { title: "Private clients", icon: "key", text: "Banking around a family's balance sheet. See [Private Banking](/wealth-management/private-banking)." },
          ],
        },
      ],
    },
    {
      title: "Plan a loan",
      blocks: ["Estimate a monthly instalment before you speak to us.", { widget: "loan-calculator" }],
    },
    {
      title: "Banking safely",
      blocks: [
        {
          faq: [
            { q: "Will Chetty & Son ever ask for my OTP or PIN?", a: "No. We never ask for passwords, OTPs, card PINs or UPI PINs, by phone, message or email. Report anyone who does through [Report a Security Concern](/security) and to the National Cyber Crime Helpline on 1930." },
            { q: "How fast do domestic payments settle?", a: "UPI and IMPS move money in seconds at any hour. NEFT and RTGS are available round the clock on every day of the year, as the Reserve Bank of India has allowed since December 2019 and December 2020 respectively." },
            { q: "How do I raise a complaint?", a: "Follow the levels on [Grievance Redressal](/legal/grievance-redressal) or the escalation path on our [contact page](/contact#grievance)." },
          ],
        },
      ],
    },
  ],

  "/banking/consumer": [
    {
      title: "Plan a loan",
      blocks: ["See the monthly instalment for a home, car or personal loan at the rate and term you choose.", { widget: "loan-calculator" }],
    },
    {
      title: "Opening an account",
      blocks: [
        { steps: ["Download the app or write to us.", "Complete KYC with your PAN and Aadhaar, by video if you prefer.", "Fund the account by UPI or bank transfer.", "Choose your cards, savings and investments."] },
        { faq: [{ q: "What do I need?", a: "Your PAN, an officially valid document for address such as Aadhaar, and a mobile number linked to it." }, { q: "Can non-resident Indians open an account?", a: "Yes, NRE and NRO accounts, through our international offices or [Private Banking](/wealth-management/private-banking)." }] },
      ],
    },
  ],

  "/banking/commercial-and-transaction": [
    {
      title: "How we onboard a business",
      blocks: [
        { steps: ["A relationship manager learns how money moves through your business.", "We agree the accounts, limits and channels you need.", "KYC for the company and its authorised signatories.", "Go live on [C&S Treasury](/platforms/treasury), with host-to-host or API connections if you need them."] },
      ],
    },
    {
      title: "Common questions",
      blocks: [
        {
          faq: [
            { q: "Which payment rails can I use?", a: "NEFT, RTGS, IMPS, UPI and NACH in India, and SWIFT for cross-border payments." },
            { q: "Can you finance exports and imports?", a: "Yes: letters of credit, bank guarantees, and pre- and post-shipment finance." },
            { q: "Do you connect to our ERP?", a: "Yes, through [C&S Treasury](/platforms/treasury) files and APIs." },
          ],
        },
      ],
    },
  ],

  "/banking/securities-services": [
    {
      title: "Who uses securities services",
      blocks: [
        {
          points: [
            { title: "Foreign portfolio investors", icon: "globe", text: "Custody, registration support and reporting for investors entering India." },
            { title: "Mutual funds and AIFs", icon: "pie-chart", text: "Custody and fund accounting for domestic funds." },
            { title: "Insurers and pension funds", icon: "shield", text: "Safekeeping and reporting for long-horizon portfolios." },
            { title: "Issuers", icon: "file-text", text: "Corporate trust and agency services for bonds and structured issues." },
          ],
        },
        "Indian equities settle on a T+1 cycle, which the market completed moving to in January 2023.",
      ],
    },
  ],

  "/global-markets": [
    {
      title: "Markets we reach",
      blocks: [
        "Our desks reach the markets profiled on [Markets](/markets) and our [partner exchanges](/about/partner-exchanges), and work the US 23/5 trading day from our eight cities. See the clock wall on the [home page](/#markets) for every session open now.",
        { pages: ["/markets", "/about/partner-exchanges", "/trading-hours", "/platforms/terminal"] },
      ],
    },
  ],

  "/global-markets/equities": [
    {
      title: "How we execute",
      blocks: [
        { steps: ["Pre-trade: liquidity, impact and the right strategy for the order.", "Execution: high-touch for size and difficulty, algorithms for the rest.", "Post-trade: transaction cost analysis against the benchmark you choose.", "Settlement: T+1 in India and the United States."] },
      ],
    },
    {
      title: "Common questions",
      blocks: [{ faq: [{ q: "Can I trade outside India?", a: "Yes, through our desks in New York, London, Dubai, Singapore and Sydney." }, { q: "Do you offer block trades?", a: "Yes, through each exchange's block deal window and our ECM team for larger placements. See [Equity Capital Markets](/investment-banking/equity-capital-markets)." }] }],
    },
  ],

  "/global-markets/fixed-income-currencies-commodities": [
    {
      title: "Who we serve",
      blocks: [
        {
          points: [
            { title: "Corporates", icon: "building", text: "Hedging currency, interest-rate and commodity exposure in their operations." },
            { title: "Banks and NBFCs", icon: "landmark", text: "Government securities, money markets and balance-sheet management." },
            { title: "Funds and insurers", icon: "pie-chart", text: "Liquidity in government and corporate bonds." },
            { title: "Families", icon: "users", text: "Bonds and gold for long-term portfolios, through [Wealth Management](/wealth-management)." },
          ],
        },
      ],
    },
    { title: "Learn the instruments", blocks: [{ links: [{ href: "/education/futures-fundamentals", title: "Futures Fundamentals", text: "Margin, hedging and settlement." }, { href: "/insights/product-analysis", title: "Product Analysis", text: "Including our note on the U.S. Treasury curve." }, { href: "/markets/cbot", title: "CBOT", text: "U.S. Treasury futures and agricultural benchmarks." }] }] },
  ],

  "/global-markets/prime-services": [
    {
      title: "How onboarding works",
      blocks: [{ steps: ["Introduction and due diligence on the fund and its managers.", "Agreements for financing, custody and securities lending.", "Connectivity: FIX, APIs and reporting into your systems.", "First trade, with daily margin and exposure reporting."] }],
    },
    { title: "Common questions", blocks: [{ faq: [{ q: "Do you work with Category III AIFs?", a: "Yes. Category III alternative investment funds, which may use leverage and complex trading strategies, are a core client group." }, { q: "Do you offer capital introduction?", a: "Yes, to investors who have asked to meet managers like you." }] }] },
  ],

  "/global-markets/securities-broking": [
    {
      title: "Before you trade",
      blocks: [
        { faq: [{ q: "What do I need to open a trading and demat account?", a: "PAN, proof of address, a bank account and in-person or video KYC." }, { q: "How are my funds and securities protected?", a: "Client funds are kept apart from the firm's own, and securities are held in your own demat account with a depository." }, { q: "How do I check that a broker is registered?", a: "See [Find a Broker](/reference/find-a-broker)." }] },
      ],
    },
  ],

  "/research": [
    {
      title: "How our research is made",
      blocks: [
        { steps: ["An analyst states a thesis and what would prove it wrong.", "Models are built transparently, with every input sourced.", "qGR's Earth Analytics tests the thesis against ground truth.", "A supervisory analyst reviews the report before it is published.", "Forecasts are tracked against outcomes and the record is kept."] },
        "See [Global Research (qGR)](/about/global-research) for the principles behind it.",
      ],
    },
    { title: "Published research", blocks: [{ pages: ["/insights/economic-research", "/insights/product-analysis", "/insights/market-commentary"] }] },
  ],

  "/investment-banking": [
    {
      title: "How a mandate runs",
      blocks: [{ steps: ["Preparation: the equity story, the numbers and the buyers or investors who matter.", "Outreach: a confidential process run to a timetable.", "Negotiation: price, structure and terms.", "Execution: documentation, regulatory approvals and closing.", "After the deal: integration, investor relations and the next transaction."] }],
    },
    { title: "Learn more", blocks: [{ links: [{ href: "/insights/capital-markets", title: "Capital Markets notes", text: "How IPOs, roadshows and open offers work in India." }, { href: "/about/our-people", title: "Our People", text: "The leadership accountable for every mandate." }] }] },
  ],

  "/investment-banking/mergers-and-acquisitions": [
    { title: "Common questions", blocks: [{ faq: [{ q: "When does an acquisition of a listed Indian company trigger an open offer?", a: "Under SEBI's takeover regulations, acquiring 25% or more of the voting rights, or control, requires an open offer to the other shareholders. See our note on [open offers](/insights/capital-markets)." }, { q: "Do you advise on cross-border deals?", a: "Yes, with our offices in New York, London, Dubai, Singapore and Sydney." }] }] },
  ],

  "/investment-banking/equity-capital-markets": [
    { title: "An IPO in five steps", blocks: [{ steps: ["Readiness: accounts, governance and the equity story.", "Draft red herring prospectus filed with SEBI and the exchanges.", "Roadshow and anchor book.", "The issue opens for at least three working days.", "Allotment and listing."] }, "Read [How an IPO comes to market in India](/insights/articles/how-an-ipo-comes-to-market)."] },
  ],

  "/investment-banking/debt-capital-markets": [
    { title: "Common questions", blocks: [{ faq: [{ q: "Which bonds can be listed in India?", a: "Non-convertible debentures and other debt securities under SEBI's regulations for the issue and listing of non-convertible securities." }, { q: "Do you arrange green bonds?", a: "Yes. See our note on [green bonds](/insights/esg)." }] }] },
  ],

  "/advisory": [
    { title: "Common questions", blocks: [{ faq: [{ q: "Do you advise companies that are not our banking clients?", a: "Yes. Advisory is a business in its own right; mandates are run apart from banking and trading." }, { q: "How are engagements priced?", a: "By scope and outcome, agreed in writing before work begins." }] }] },
  ],

  "/advisory/institute": [
    { title: "Read and listen", blocks: [{ pages: ["/publications", "/education/podcasts", "/education/events-and-webinars"] }] },
  ],

  "/wealth-management": [
    { title: "Services for families", blocks: [{ pages: ["/wealth-management/private-banking", "/wealth-management/family-office", "/wealth-management/family-trust", "/wealth-management/concierge"] }] },
    {
      title: "Common questions",
      blocks: [
        {
          faq: [
            { q: "What is the minimum for portfolio management services?", a: "SEBI sets the minimum investment for portfolio management services at ₹50 lakh." },
            { q: "Can I invest abroad from India?", a: "Yes, within the Liberalised Remittance Scheme, which allows resident individuals to remit up to USD 250,000 each financial year." },
            { q: "How am I charged?", a: "As set out in writing in your investment policy before we invest." },
          ],
        },
      ],
    },
  ],

  "/wealth-management/family-office": [
    { title: "Related services", blocks: [{ pages: ["/wealth-management/family-trust", "/wealth-management/concierge"] }] },
  ],

  "/asset-management": [
    { title: "Our mutual funds", blocks: ["Equity, debt and hybrid schemes managed to the firm's value philosophy. See [Mutual Funds](/investments/mutual-funds) for each fact sheet.", { pages: ["/investments/mutual-funds", "/investor-relations/nav-and-dividends", "/investor-relations/downloads"] }] },
    {
      title: "Understanding risk",
      blocks: [
        { faq: [{ q: "What is the riskometer?", a: "Every Indian mutual fund scheme shows a SEBI riskometer with six levels: Low, Low to Moderate, Moderate, Moderately High, High and Very High." }, { q: "Where do I find scheme documents?", a: "On [Downloads](/investor-relations/downloads): the Scheme Information Document, Key Information Memorandum and Statement of Additional Information." }] },
        { note: "Mutual fund investments are subject to market risks; read all scheme-related documents carefully." },
      ],
    },
  ],

  "/private-markets": [
    {
      title: "Investing in our funds",
      blocks: [
        { faq: [{ q: "What is the minimum investment in an AIF?", a: "SEBI sets a minimum of ₹1 crore per investor for alternative investment funds, with lower limits for employees and directors of the manager." }, { q: "What are AIF categories?", a: "Category I funds invest in start-ups, social ventures and infrastructure; Category II covers private equity and debt funds; Category III funds may use leverage and complex trading strategies." }] },
      ],
    },
    { title: "Our venture arm", blocks: [{ pages: ["/private-markets/venture-capital", "/investments/operating-companies"] }] },
  ],

  "/private-markets/private-equity": [
    { title: "For founders and owners", blocks: [{ steps: ["A first conversation, under a confidentiality agreement.", "Diligence on the business, its people and its market.", "Terms: price, governance and the plan for growth.", "Partnership: our operating support for the life of the investment."] }, { contacts: [{ title: "Private markets", text: "Companies seeking capital.", box: "privatemarkets" }, { title: "Chetty & Son Ventures", text: "Seed and Series A founders.", box: "ventures" }] }] },
  ],

  "/private-markets/private-credit": [
    {
      title: "Who we lend to",
      blocks: [
        { points: [{ title: "Mid-market companies", icon: "building", text: "Growth, acquisition and refinancing loans." }, { title: "Sponsors", icon: "handshake", text: "Financing for buyouts and portfolio companies." }, { title: "Real estate", icon: "home", text: "Construction and last-mile funding." }, { title: "Special situations", icon: "scale", text: "Capital for companies in transition, including under the Insolvency and Bankruptcy Code." }] },
      ],
    },
    { title: "How a loan comes together", blocks: [{ steps: ["Term sheet within weeks of a first meeting.", "Diligence and security package.", "Documentation and disbursement.", "Monitoring through to repayment."] }] },
  ],

  "/private-markets/real-assets": [
    { title: "Common questions", blocks: [{ faq: [{ q: "Can individuals invest in infrastructure and real estate?", a: "Yes, through listed REITs and InvITs regulated by SEBI, or through our funds for eligible investors." }, { q: "Do you invest in farmland and vineyards?", a: "Yes, including for the family office's own portfolio. See [Ownership & Governance](/about/governance)." }] }] },
  ],

  "/platforms": [
    { title: "Request access", blocks: [{ steps: ["Tell us which platform you need and who will use it.", "We set up entitlements and, where needed, connectivity to your systems.", "Training for your users.", "A named contact for support at any hour of the trading day."] }, { contacts: [{ title: "Platforms", text: "Access, demos and support.", box: "platforms" }] }] },
    { title: "Technology behind the platforms", blocks: [{ pages: ["/about/technology", "/about/global-research"] }] },
  ],

  "/platforms/terminal": [
    {
      title: "Go further with C&S Terminal",
      blocks: [
        {
          points: [
            { title: "Research at hand", icon: "book-open", text: "qGR research and our published notes beside the prices they discuss." },
            { title: "News that connects", icon: "newspaper", text: "Headlines linked to the companies and instruments they move." },
            { title: "Instant connections", icon: "message-square", text: "Secure chat with our desks and your counterparties." },
            { title: "Your workspace", icon: "layout", text: "Arrange monitors, charts and screens the way you work." },
            { title: "Alerts", icon: "bell", text: "Price, news and level alerts. See [Price Action Alerts](/education/price-action-alerts)." },
            { title: "Learn the terminal", icon: "graduation-cap", text: "Training and the [Trading Simulator](/education/trading-simulator)." },
          ],
        },
      ],
    },
    { title: "Request a demo", blocks: ["Tell us who you are and what you need, and we will connect you to the right person.", { contacts: [{ title: "C&S Terminal", text: "Demos, access and support.", box: "platforms" }] }] },
  ],

  "/platforms/markets-portal": [
    { title: "Common questions", blocks: [{ faq: [{ q: "Is there an API?", a: "Yes, for pricing, research and execution." }, { q: "Who can use C&S Markets?", a: "Institutional clients of our [Global Markets](/global-markets) business." }] }] },
  ],

  "/platforms/treasury": [
    { title: "Common questions", blocks: [{ faq: [{ q: "Which payments can I make?", a: "NEFT, RTGS, IMPS, UPI, NACH and SWIFT, with approvals set to your own authority matrix." }, { q: "Can it connect to our ERP?", a: "Yes, by file or API." }] }] },
  ],

  "/platforms/ledger": [
    { title: "Tokenised assets", blocks: ["C&S Ledger records Physical Entity Tokens (PETs), our own tokenised asset class. See [Equity Investments](/investments/equity-investments)."] },
  ],

  "/platforms/equity-plans": [
    { title: "Regulation", blocks: ["Plans for listed Indian companies are run under SEBI's Share Based Employee Benefits and Sweat Equity Regulations, 2021."] },
  ],

  "/careers": [
    {
      title: "Our values",
      blocks: [
        { points: [{ title: "Stewardship", icon: "shield", text: "We treat our clients' capital as our own, with a profound sense of responsibility." }, { title: "Integrity", icon: "scale", text: "We operate with unwavering ethical standards and transparency in all our dealings." }, { title: "Long-term perspective", icon: "hourglass", text: "We make decisions based on decades, not quarters, fostering a stable and patient environment." }, { title: "Meritocracy", icon: "award", text: "We value intellectual curiosity and rigorous analysis, and we reward performance based on merit." }] },
      ],
    },
    {
      title: "Current openings",
      blocks: [
        "We are always interested in hearing from exceptional individuals with a background in finance, analysis, and operations who align with our philosophy. We encourage qualified candidates to submit their credentials for future consideration.",
        { contacts: [{ title: "Career Opportunities", text: "Applications and questions about roles.", box: "careers" }] },
        { note: "Chetty & Son is an equal opportunity employer. We do not respond to unsolicited inquiries from recruitment agencies. We never charge a fee for an application, interview or offer; report anyone who asks for one through [Report a Security Concern](/security)." },
      ],
    },
  ],

  "/newsroom": [
    { title: "Releases and resources", blocks: [{ pages: ["/about/media-room", "/investor-relations/news", "/about/our-people"] }] },
  ],

  "/about/presence": [
    { title: "Office directory", blocks: ["Addresses, mailboxes and the time in each city now.", { widget: "office-directory" }] },
    { title: "Regions", blocks: [{ pages: ["/about/international/asia-pacific", "/about/international/emea", "/about/international/latin-america"] }] },
  ],

  "/legal/regulatory-disclosures": [
    { title: "Related contacts", blocks: [{ contacts: [{ title: "Regulatory & Compliance", text: "Office of the General Counsel.", box: "compliance" }, { title: "Complaints", text: "Level 1 of our grievance redressal mechanism.", box: "grievanceofficer" }] }] },
  ],

  "/investments": [
    { title: "Our principles", blocks: [{ quote: "Successful investing is about owning pieces of wonderful businesses for long periods.", by: "A. Chetty, Chairman" }] },
  ],

  "/investor-relations/common-stock": [
    { title: "Shareholder services", blocks: [{ faq: [{ q: "How do I update my address or bank details?", a: "Write to the transfer agent above with your folio and the change." }, { q: "Where are the annual reports?", a: "On [Annual & Interim Reports](/investor-relations/reports)." }] }, { contacts: [{ title: "Investor Relations", text: "Shareholders and analysts.", box: "ir" }] }] },
  ],

  "/investor-relations/sec-filings": [
    { title: "Filing types explained", blocks: [{ table: { head: ["Form", "What it contains"], rows: [["10-K", "Annual report with audited financial statements"], ["10-Q", "Quarterly report with unaudited financial statements"], ["8-K", "Current report on material events"], ["DEF 14A", "Definitive proxy statement for the annual meeting"], ["3, 4, 5", "Ownership and changes in ownership by insiders"]] } }] },
  ],

  "/investor-relations/news": [
    { title: "Receive releases", blocks: ["Choose Firm announcements on [Email Updates](/subscribe) to receive each release by email.", { contacts: [{ title: "Media Room", text: "Press and media inquiries.", box: "media" }] }] },
  ],

  "/investor-relations/downloads": [
    { title: "Help with forms", blocks: [{ faq: [{ q: "Where do I send a completed form?", a: "To Investor Relations, by email, or to your relationship manager." }, { q: "Which documents should I read before investing in a fund?", a: "The Scheme Information Document, Key Information Memorandum and Statement of Additional Information." }] }] },
  ],

  "/education": [
    { title: "Start here", blocks: [{ steps: ["Take [Introduction to Futures Trading](/education/courses) and [Futures Fundamentals](/education/futures-fundamentals).", "Practise on the [Trading Simulator](/education/trading-simulator).", "Follow the markets with [Market Commentary](/insights/market-commentary) and the [Podcasts](/education/podcasts).", "Test yourself in the [Trading Challenge](/education/trading-challenge)."] }] },
  ],

  "/education/academic-resources": [
    { title: "More reading", blocks: [{ pages: ["/publications", "/about/global-research", "/insights/product-analysis"] }] },
  ],

  "/education/video-archive": [
    { title: "Learn the concepts", blocks: [{ faq: [{ q: "What are contango and backwardation?", a: "Contango is when later-dated futures trade above earlier ones; backwardation is the reverse." }, { q: "What does the VIX measure?", a: "The market's expectation of 30-day volatility of the S&P 500, derived from index option prices." }] }] },
  ],

  "/education/podcasts": [{ title: "Related", blocks: [{ pages: ["/insights/market-commentary", "/education/video-archive", "/education/events-and-webinars"] }] }],

  "/education/events-and-webinars": [{ title: "Never miss a session", blocks: ["Choose your topics on [Email Updates](/subscribe) to hear about upcoming events."] }],

  "/reference": [
    { title: "Official sources", blocks: [{ links: [{ href: "https://www.cmegroup.com", title: "CME Group", text: "Rulebooks, fees and contract specifications for CME, CBOT, NYMEX and COMEX." }, { href: "https://www.sebi.gov.in", title: "SEBI", text: "Securities and Exchange Board of India." }, { href: "https://www.nseindia.com", title: "NSE", text: "National Stock Exchange of India." }, { href: "https://www.cftc.gov", title: "CFTC", text: "U.S. Commodity Futures Trading Commission." }] }] },
  ],

  "/reference/registrars-advisories": [{ title: "Who files", blocks: ["Futures commission merchants file regulatory reports with the exchange and the CFTC; questions on a specific filing go to our membership team.", { contacts: [{ title: "Memberships", text: "Registrant and filing questions.", box: "memberships" }] }] }],
  "/reference/rule-filings": [{ title: "Where filings are published", blocks: ["Exchange rule filings are published by the exchange and by its regulator: the CFTC for U.S. futures exchanges and SEBI for Indian exchanges.", { pages: ["/reference/rulebooks", "/reference/regulatory-guidance", "/reference/notices"] }] }],
  "/reference/regulatory-guidance": [{ title: "Related", blocks: [{ pages: ["/reference/position-limits", "/reference/rulebooks", "/reference/rule-filings"] }] }],
  "/reference/notices": [{ title: "Receive notices", blocks: ["Choose Firm announcements on [Email Updates](/subscribe), or follow each exchange's own notices."] }],
  "/reference/position-limits": [{ title: "Common questions", blocks: [{ faq: [{ q: "What is an accountability level?", a: "A position size above which the exchange may ask a trader for information about the position, or to stop increasing it." }, { q: "Can I hold more than the limit to hedge?", a: "Bona fide hedgers may apply to the exchange for an exemption." }] }] }],
  "/reference/rulebooks": [{ title: "Related", blocks: [{ pages: ["/reference/rule-filings", "/reference/regulatory-guidance", "/markets"] }] }],
  "/reference/tools-and-resources": [{ title: "Calculators on this site", blocks: [{ links: [{ href: "/wealth-management", title: "Growth calculator", text: "Compounding of a lump sum and monthly additions." }, { href: "/banking/consumer", title: "Loan calculator", text: "Monthly instalments on a loan." }] }] }],

  "/settings": [{ title: "Your privacy", blocks: ["This website sets no cookies. See [Cookie Notice](/legal/cookies) and [Privacy Policy](/legal/privacy)."] }],
};
