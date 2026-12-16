import type { Doc } from "../doc";

/** Investment banking, markets, banking and advisory. */
export const businessDocs: Record<string, Doc> = {
  "/what-we-do": {
    lead: "One firm for every financial decision a company, institution or family makes: what to buy and sell, how to raise and manage capital, where to invest and how to run the business behind it.",
    sections: [
      {
        title: "Banking and markets",
        blocks: [
          {
            points: [
              { title: "Investment Banking", text: "Mergers and acquisitions, equity and debt capital markets, and restructuring. See [Investment Banking](/investment-banking)." },
              { title: "Global Markets", text: "Sales, trading, broking and financing in equities, fixed income, currencies and commodities. See [Global Markets](/global-markets)." },
              { title: "Research", text: "Company, sector, economic and strategy research for institutional investors. See [Research](/research)." },
              { title: "Banking", text: "Consumer, commercial and transaction banking, and securities services. See [Banking](/banking)." },
            ],
          },
        ],
      },
      {
        title: "Wealth and investing",
        blocks: [
          {
            points: [
              { title: "Wealth Management", text: "Portfolios, private banking and family office services for individuals and families. See [Wealth Management](/wealth-management)." },
              { title: "Asset Management", text: "Equity, fixed income, multi-asset and quantitative portfolios. See [Asset Management](/asset-management)." },
              { title: "Private Markets", text: "Private equity, private credit and real assets. See [Private Markets](/private-markets)." },
            ],
          },
        ],
      },
      {
        title: "Advice and technology",
        blocks: [
          {
            points: [
              { title: "Strategy & Advisory", text: "Strategy, performance improvement, M&A integration, and digital and AI build. See [Strategy & Advisory](/advisory)." },
              { title: "Platforms", text: "C&S Terminal, C&S Markets, C&S Treasury, C&S Ledger, C&S Assist and C&S Equity Plans. See [Platforms](/platforms)." },
            ],
          },
          "Most clients use more than one business. A founder may sell a stake through our M&A team, place the proceeds with our wealth managers and set up an employee stock plan on C&S Equity Plans. One coverage banker keeps the whole relationship in view.",
        ],
      },
    ],
    related: ["/about", "/platforms", "/contact"],
  },

  "/investment-banking": {
    lead: "We advise companies, financial sponsors, public-sector enterprises and governments on their most consequential transactions, and raise the equity and debt that pays for them.",
    sections: [
      {
        title: "What we do",
        blocks: [
          {
            points: [
              { title: "Mergers & Acquisitions", text: "Buy-side and sell-side advice, takeovers and open offers, defence, joint ventures and restructuring. See [Mergers & Acquisitions](/investment-banking/mergers-and-acquisitions)." },
              { title: "Equity Capital Markets", text: "IPOs, follow-on offerings, QIPs, rights issues, offers for sale and block trades. See [Equity Capital Markets](/investment-banking/equity-capital-markets)." },
              { title: "Debt Capital Markets", text: "Bonds, syndicated loans, leveraged and acquisition finance, and securitisation. See [Debt Capital Markets](/investment-banking/debt-capital-markets)." },
            ],
          },
        ],
      },
      {
        title: "How we cover clients",
        blocks: [
          "Each client has a senior coverage banker who knows its sector and its owners. Product specialists in M&A, equity and debt join the team when a transaction needs them, and the same people stay with the client from the first conversation to completion.",
          {
            list: [
              "Industry groups: financial institutions; technology, media and telecoms; consumer and retail; healthcare and life sciences; industrials and infrastructure; energy, power and renewables; real estate.",
              "Client groups: family-owned companies, private equity and venture investors, public-sector enterprises and government, and multinational companies investing in India.",
            ],
          },
        ],
      },
      {
        title: "Cross-border",
        blocks: [
          "Indian companies buying abroad and international companies entering India need a bank that works on both sides. Our teams in Mumbai, Bengaluru and Delhi work with investors and counterparties through New York, London, Dubai, Singapore and Sydney.",
        ],
      },
    ],
    related: ["/global-markets", "/advisory", "/insights/capital-markets"],
  },

  "/investment-banking/mergers-and-acquisitions": {
    lead: "Advice on buying, selling, merging and defending companies, from the first strategic question to the day the transaction closes.",
    sections: [
      {
        title: "Services",
        blocks: [
          {
            points: [
              { title: "Sell-side", text: "Preparing a business for sale, finding the right buyers in India and abroad, and running a competitive process that protects value and confidentiality." },
              { title: "Buy-side", text: "Identifying targets, valuation, due diligence coordination, negotiation and financing, with our debt team arranging acquisition finance where needed." },
              { title: "Public M&A", text: "Takeovers of listed companies, open offers under SEBI's takeover regulations, delistings and schemes of arrangement. See [How an open offer works](/insights/articles/open-offers-explained)." },
              { title: "Defence and activism", text: "Preparing boards and promoters for unsolicited approaches and shareholder campaigns." },
              { title: "Restructuring", text: "Advice to companies and creditors on recapitalisation, distressed sales and resolution under the Insolvency and Bankruptcy Code." },
              { title: "Fairness opinions and valuation", text: "Independent valuation for boards and committees approving a transaction." },
            ],
          },
        ],
      },
      {
        title: "After the deal",
        blocks: [
          "Most of a deal's value is won or lost after it closes. Our [Strategy & Advisory](/advisory) practice plans and runs integration, so the advisers who priced the synergies help deliver them.",
        ],
      },
    ],
    related: ["/investment-banking/equity-capital-markets", "/investment-banking/debt-capital-markets", "/advisory"],
  },

  "/investment-banking/equity-capital-markets": {
    lead: "We take companies public, raise follow-on equity, and sell large blocks of shares for promoters, sponsors and governments.",
    sections: [
      {
        title: "Offerings",
        blocks: [
          {
            points: [
              { title: "Initial public offerings", text: "Mainboard and SME listings on NSE and BSE, from readiness work and the draft offer document to pricing and listing. See [How an IPO comes to market](/insights/articles/how-an-ipo-comes-to-market)." },
              { title: "Qualified institutions placements", text: "Fast capital raising for listed companies from institutional investors." },
              { title: "Rights issues and preferential allotments", text: "Raising capital from existing shareholders or chosen investors." },
              { title: "Offers for sale and block trades", text: "Secondary sales by promoters, private equity funds and the government, through the exchange mechanism or overnight blocks." },
              { title: "Equity-linked", text: "Convertible bonds and exchangeable instruments." },
            ],
          },
        ],
      },
      {
        title: "Underwriting and distribution",
        blocks: [
          "We underwrite and distribute offerings to domestic mutual funds, insurers and pension funds, foreign portfolio investors, family offices and individual investors. Our broking and wealth businesses carry offerings to individual investors across India.",
        ],
      },
      {
        title: "Roadshows",
        blocks: [
          "A roadshow is where an offering is sold. We plan the investor meetings, prepare management, and run non-deal roadshows between transactions so that investors already know a company before it comes to market. See [What happens on a roadshow](/insights/articles/what-happens-on-a-roadshow).",
        ],
      },
    ],
    related: ["/investment-banking/mergers-and-acquisitions", "/global-markets/equities", "/research"],
  },

  "/investment-banking/debt-capital-markets": {
    lead: "We raise debt for companies, financial institutions and public-sector issuers, in rupees and in foreign currency, from banks and bond investors.",
    sections: [
      {
        title: "Products",
        blocks: [
          {
            points: [
              { title: "Bonds", text: "Rupee corporate bonds and non-convertible debentures, public and private, and bonds in foreign currency for Indian issuers." },
              { title: "Loans", text: "Syndicated and bilateral term loans, and external commercial borrowings." },
              { title: "Leveraged and acquisition finance", text: "Financing for acquisitions and sponsor-backed transactions, arranged alongside our M&A advice." },
              { title: "Structured finance and securitisation", text: "Asset-backed financing for lenders and companies with predictable receivables." },
              { title: "Green and sustainability-linked debt", text: "Bonds and loans whose proceeds or pricing are tied to environmental outcomes." },
              { title: "Ratings advisory", text: "Preparing issuers for credit rating agencies before they borrow." },
            ],
          },
        ],
      },
      {
        title: "Distribution",
        blocks: [
          "Our fixed income sales team places debt with banks, mutual funds, insurers, provident and pension funds and foreign investors, and our trading desk provides secondary liquidity after issue. See [Fixed Income, Currencies & Commodities](/global-markets/fixed-income-currencies-commodities).",
        ],
      },
    ],
    related: ["/global-markets/fixed-income-currencies-commodities", "/private-markets/private-credit", "/banking/commercial-and-transaction"],
  },

  "/global-markets": {
    lead: "Sales, trading, research and financing for institutional investors, companies and individuals, across Indian and international markets.",
    sections: [
      {
        title: "Businesses",
        blocks: [
          {
            points: [
              { title: "Equities", text: "Cash equities, derivatives, electronic and program trading, and blocks. See [Equities](/global-markets/equities)." },
              { title: "Fixed income, currencies and commodities", text: "Government and corporate bonds, rates, foreign exchange and commodities. See [FICC](/global-markets/fixed-income-currencies-commodities)." },
              { title: "Prime services", text: "Financing, clearing and securities lending for hedge funds. See [Prime Services](/global-markets/prime-services)." },
              { title: "Securities broking", text: "Execution and research for institutions and individuals. See [Securities Broking](/global-markets/securities-broking)." },
            ],
          },
        ],
      },
      {
        title: "How clients reach us",
        blocks: [
          "Through a salesperson, through our trading algorithms, or on [C&S Markets](/platforms/markets-portal), where clients read research, price trades and execute by web or API. Professional users see live markets on [C&S Terminal](/platforms/terminal).",
        ],
      },
      {
        title: "Risk",
        blocks: [
          "Every desk trades within limits set and monitored by a risk function that is independent of the business. Positions are valued daily and tested against severe market moves.",
        ],
      },
    ],
    related: ["/research", "/platforms/markets-portal", "/trading-hours"],
  },

  "/global-markets/equities": {
    lead: "Execution, liquidity and insight in Indian and international equities for institutional investors.",
    sections: [
      {
        title: "What we offer",
        blocks: [
          {
            points: [
              { title: "Cash equities", text: "High-touch sales trading on NSE and BSE, with access to international markets." },
              { title: "Equity derivatives", text: "Index and stock futures and options, and structured hedging for institutions and promoters." },
              { title: "Electronic trading", text: "Algorithms for VWAP, TWAP, implementation shortfall and liquidity seeking, with transaction cost analysis after every order." },
              { title: "Program and portfolio trading", text: "Risk and agency execution of baskets and index rebalances." },
              { title: "Blocks", text: "Discreet execution of large positions for funds, promoters and sponsors." },
              { title: "Corporate access", text: "Meetings between investors and company management, and site visits." },
            ],
          },
        ],
      },
    ],
    related: ["/global-markets/prime-services", "/research", "/investment-banking/equity-capital-markets"],
  },

  "/global-markets/fixed-income-currencies-commodities": {
    lead: "Prices, liquidity and hedging in rates, credit, currencies and commodities for investors, banks and companies.",
    sections: [
      {
        title: "Markets",
        blocks: [
          {
            points: [
              { title: "Rates", text: "Government securities, state development loans, treasury bills and interest rate swaps." },
              { title: "Credit", text: "Corporate bonds, commercial paper and certificates of deposit, in primary issues and the secondary market." },
              { title: "Currencies", text: "Spot, forwards and options in the rupee and major currencies, for importers, exporters, investors and banks." },
              { title: "Commodities", text: "Hedging in precious metals, base metals and energy for producers and consumers." },
            ],
          },
          "Companies hedge currency and commodity risk with us directly, or through [C&S Treasury](/platforms/treasury), which shows their exposures next to their cash.",
        ],
      },
    ],
    related: ["/investment-banking/debt-capital-markets", "/platforms/treasury", "/research"],
  },

  "/global-markets/prime-services": {
    lead: "Everything a hedge fund needs from a bank, in one relationship: financing, clearing, custody, securities lending and introductions to investors.",
    sections: [
      {
        title: "Services",
        blocks: [
          {
            points: [
              { title: "Financing", text: "Margin financing and synthetic financing through swaps." },
              { title: "Clearing and custody", text: "Clearing on Indian exchanges and safekeeping through our [Securities Services](/banking/securities-services) business." },
              { title: "Securities lending", text: "Borrowing for short positions and lending to enhance returns, within the rules of each market." },
              { title: "Capital introduction", text: "Introducing managers to family offices, institutions and fund platforms in India, the Gulf and Singapore." },
              { title: "Fund launch support", text: "Help with structure, service providers and operations for new managers." },
            ],
          },
        ],
      },
    ],
    related: ["/global-markets/equities", "/banking/securities-services", "/asset-management"],
  },

  "/global-markets/securities-broking": {
    lead: "Stock broking for institutions and individuals: research, advice and execution on Indian exchanges, with access to international markets.",
    sections: [
      {
        title: "Institutional broking",
        blocks: ["Sales, research and execution for mutual funds, insurers, pension funds and foreign portfolio investors. See [Equities](/global-markets/equities)."],
      },
      {
        title: "Individual investors",
        blocks: [
          "Trading and investing accounts with research, IPO applications and portfolio views, on the web and in the Chetty & Son app. Clients who want advice work with our [wealth managers](/wealth-management); clients who invest on their own use our self-directed service.",
          { note: "Investments in the securities market are subject to market risks. Read all the related documents carefully before investing." },
        ],
      },
    ],
    related: ["/banking/consumer", "/wealth-management", "/legal/grievance-redressal"],
  },

  "/research": {
    lead: "Independent analysis of Indian companies, sectors, the economy and markets, for the institutional investors we serve.",
    sections: [
      {
        title: "Coverage",
        blocks: [
          {
            points: [
              { title: "Equity research", text: "Company and sector analysis across financials, technology, consumer, healthcare, industrials, energy and real estate." },
              { title: "Economics", text: "India's growth, inflation, fiscal position, external accounts and monetary policy." },
              { title: "Strategy", text: "Market valuation, flows and portfolio positioning." },
              { title: "Fixed income and currency strategy", text: "Rates, credit and the rupee." },
            ],
          },
        ],
      },
      {
        title: "Independence",
        blocks: [
          "Research analysts are separated from investment banking and trading by information barriers. Their pay does not depend on any banking transaction, and every report discloses the firm's relationships with the company covered. Research reports are available to clients on [C&S Markets](/platforms/markets-portal) and [C&S Terminal](/platforms/terminal).",
          "Explainers and perspectives for a general audience are published in [Insights](/insights). They are not research reports and are not recommendations.",
        ],
      },
    ],
    related: ["/global-markets", "/advisory/institute", "/insights"],
  },

  "/banking": {
    lead: "Banking for people and for businesses, and the infrastructure institutions use to hold and move securities.",
    sections: [
      {
        title: "Businesses",
        blocks: [
          {
            points: [
              { title: "Consumer banking", text: "Accounts, cards, loans and investing in one app. See [Consumer Banking](/banking/consumer)." },
              { title: "Commercial and transaction banking", text: "Cash management, payments, trade finance and working capital. See [Commercial & Transaction Banking](/banking/commercial-and-transaction)." },
              { title: "Securities services", text: "Custody, fund services, clearing and corporate trust. See [Securities Services](/banking/securities-services)." },
            ],
          },
        ],
      },
    ],
    related: ["/platforms/treasury", "/platforms/ledger", "/wealth-management/private-banking"],
  },

  "/banking/consumer": {
    lead: "Everyday banking and investing in one place: save, spend, borrow and invest from a single app.",
    sections: [
      {
        title: "Products",
        blocks: [
          {
            points: [
              { title: "Savings and deposits", text: "Savings accounts and fixed and recurring deposits." },
              { title: "Payments", text: "UPI, cards and bill payments." },
              { title: "Loans", text: "Home loans, personal loans and loans against securities." },
              { title: "Investing", text: "Shares, mutual funds and bonds in the same app, through our [broking](/global-markets/securities-broking) service." },
              { title: "Help when you want it", text: "[C&S Assist](/platforms/assist) answers questions at any hour and hands over to a person when you ask." },
            ],
          },
        ],
      },
      {
        title: "Your money, your data",
        blocks: [
          "We tell you what every product costs before you choose it, and we never sell your data. Complaints are handled as set out in [Grievance Redressal](/legal/grievance-redressal).",
        ],
      },
    ],
    related: ["/global-markets/securities-broking", "/wealth-management", "/legal/privacy"],
  },

  "/banking/commercial-and-transaction": {
    lead: "The daily banking a business runs on: collecting, paying, financing trade and putting surplus cash to work, in India and across borders.",
    sections: [
      {
        title: "Services",
        blocks: [
          {
            points: [
              { title: "Cash management", text: "Collections, payables, virtual accounts and real-time balances across banks." },
              { title: "Payments", text: "Domestic payments through NEFT, RTGS, IMPS and UPI, and cross-border payments." },
              { title: "Trade finance", text: "Letters of credit, guarantees, export and import finance, and supply chain finance for suppliers and dealers." },
              { title: "Liquidity", text: "Sweeps, pooling and short-term investment of surplus cash." },
              { title: "Working capital and lending", text: "Cash credit, overdrafts and term loans." },
              { title: "Foreign exchange", text: "Conversion and hedging through our [currencies desk](/global-markets/fixed-income-currencies-commodities)." },
            ],
          },
          "All of it is available in [C&S Treasury](/platforms/treasury), with host-to-host and API connections to a company's own systems.",
        ],
      },
    ],
    related: ["/platforms/treasury", "/platforms/ledger", "/investment-banking/debt-capital-markets"],
  },

  "/banking/securities-services": {
    lead: "Safekeeping, administration and settlement for the institutions that invest: asset managers, insurers, pension funds, banks, brokers and foreign investors.",
    sections: [
      {
        title: "Services",
        blocks: [
          {
            points: [
              { title: "Custody", text: "Safekeeping, settlement, corporate actions, income collection and tax services for Indian securities." },
              { title: "Fund services", text: "Fund accounting, NAV calculation, transfer agency support and investor reporting for mutual funds, AIFs and portfolio managers." },
              { title: "Clearing", text: "Clearing and settlement on Indian exchanges for brokers and institutions." },
              { title: "Foreign portfolio investor services", text: "Registration support, custody and reporting for investors entering India." },
              { title: "Corporate trust", text: "Debenture trustee and escrow services for issuers and lenders." },
              { title: "Collateral management", text: "Segregation and optimisation of collateral across counterparties." },
            ],
          },
        ],
      },
    ],
    related: ["/global-markets/prime-services", "/platforms/ledger", "/asset-management"],
  },

  "/advisory": {
    lead: "Strategy and transformation advice for leadership teams, from the board's first question to measurable results in the business.",
    sections: [
      {
        title: "Practices",
        blocks: [
          {
            points: [
              { title: "Corporate strategy", text: "Where to compete and how to win: portfolio choices, growth, market entry into and out of India, and capital allocation." },
              { title: "Performance improvement", text: "Cost, pricing, procurement and operations programmes with targets the finance team can track." },
              { title: "Customer advocacy", text: "Measuring what customers would tell a friend about a business, and running the business around it." },
              { title: "M&A strategy and integration", text: "Target screening, commercial due diligence, synergy planning and post-merger integration, working with our [M&A](/investment-banking/mergers-and-acquisitions) bankers." },
              { title: "Digital, data and AI build", text: "Engineers, data scientists and designers who build products and AI systems with a client's teams and hand them over working." },
              { title: "Family business", text: "Governance, succession and professionalising management in promoter-led companies." },
            ],
          },
        ],
      },
      {
        title: "How we work",
        blocks: [
          "Small senior teams, working on site with the client's people. Engagements end with capabilities transferred, not with a report. Where advice and a transaction meet, conflicts are reviewed by compliance before we accept the work.",
        ],
      },
    ],
    related: ["/advisory/institute", "/investment-banking", "/platforms/assist"],
  },

  "/advisory/institute": {
    lead: "The Chetty & Son Institute studies how Indian business, capital and policy are changing, and publishes what it finds for leaders and the public.",
    sections: [
      {
        title: "Research themes",
        blocks: [
          {
            list: [
              "Capital formation: how Indian companies and households finance growth.",
              "Family enterprise: governance and succession in promoter-led businesses.",
              "India in the world: trade, supply chains and cross-border capital.",
              "Technology and productivity: what AI and digital public infrastructure change for companies.",
            ],
          },
        ],
      },
      {
        title: "Publications and events",
        blocks: [
          "The Institute publishes essays and studies in [Insights](/insights), and convenes closed-door roundtables for executives, investors and policymakers. To receive its work, choose it in [Email Updates](/subscribe).",
        ],
      },
    ],
    related: ["/advisory", "/research", "/insights"],
  },
};
