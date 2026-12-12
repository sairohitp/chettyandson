import type { Doc } from "../doc";

/** Client platforms. Access to each is arranged through a client's coverage team. */
export const platformDocs: Record<string, Doc> = {
  "/platforms": {
    lead: "The tools our clients use every day to see markets, trade, move money, settle securities and look after their people.",
    sections: [
      {
        title: "Our platforms",
        blocks: [
          {
            points: [
              { title: "C&S Terminal", text: "Real-time data, analytics, news and messaging for market professionals. See [C&S Terminal](/platforms/terminal)." },
              { title: "C&S Markets", text: "Research, pricing, analytics and execution for institutional clients, on the web and by API. See [C&S Markets](/platforms/markets-portal)." },
              { title: "C&S Treasury", text: "Accounts, payments, liquidity and trade for companies, in one portal. See [C&S Treasury](/platforms/treasury)." },
              { title: "C&S Ledger", text: "Programmable settlement and tokenised assets for institutions. See [C&S Ledger](/platforms/ledger)." },
              { title: "C&S Assist", text: "An AI assistant for clients and for the people who serve them. See [C&S Assist](/platforms/assist)." },
              { title: "C&S Equity Plans", text: "Stock option and equity plan administration for companies and employees. See [C&S Equity Plans](/platforms/equity-plans)." },
            ],
          },
        ],
      },
      {
        title: "Built to be trusted",
        blocks: [
          "Every platform uses multi-factor sign-in, encrypts data in transit and at rest, and keeps an audit trail of every action. Client data is used only to serve that client. Access is arranged through your coverage team or through the [contact form](/contact).",
        ],
      },
    ],
    related: ["/global-markets", "/banking/commercial-and-transaction", "/security"],
  },

  "/platforms/terminal": {
    lead: "A desktop for market professionals: live prices, analytics, news, research and secure messaging, with India at the centre and the world one keystroke away.",
    sections: [
      {
        title: "What it does",
        blocks: [
          {
            points: [
              { title: "Market data", text: "Live and historical prices for Indian equities, derivatives, bonds, currencies and commodities, and for major international markets." },
              { title: "Company data", text: "Financial statements, shareholding patterns, corporate actions, filings and estimates for listed Indian companies." },
              { title: "Analytics", text: "Charting, screening, relative value, bond and option pricing, and portfolio risk." },
              { title: "News and research", text: "Market news, exchange announcements and Chetty & Son research in one feed." },
              { title: "Messaging", text: "Secure chat with our sales and trading desks and with other users, with compliance archiving." },
              { title: "Data feeds", text: "The same data delivered by API and file feeds into clients' own systems." },
            ],
          },
          "A command line and keyboard shortcuts take experienced users anywhere in two keystrokes; menus and search serve everyone else.",
        ],
      },
    ],
    related: ["/platforms/markets-portal", "/research", "/legal/market-data"],
  },

  "/platforms/markets-portal": {
    lead: "The digital front door to our markets business: read our research, price a trade, execute it and see the result, on the web or through our APIs.",
    sections: [
      {
        title: "What clients can do",
        blocks: [
          {
            points: [
              { title: "Research", text: "Every Chetty & Son research report and model, searchable and with alerts." },
              { title: "Pricing and execution", text: "Request prices and trade in currencies, rates and credit; route equity orders to our algorithms." },
              { title: "Structuring", text: "Design hedges and structured products visually and see scenario payoffs before asking for a price." },
              { title: "Analytics", text: "Transaction cost analysis, portfolio risk and the same models our desks use." },
              { title: "Post-trade", text: "Confirmations, settlement status and margin in one place." },
              { title: "APIs", text: "Pricing, analytics, data and execution delivered directly into clients' systems." },
            ],
          },
        ],
      },
    ],
    related: ["/global-markets", "/platforms/terminal", "/research"],
  },

  "/platforms/treasury": {
    lead: "One portal for a company's finance team: balances, payments, collections, liquidity, trade finance and currency, with approvals and controls built in.",
    sections: [
      {
        title: "Features",
        blocks: [
          {
            points: [
              { title: "Real-time visibility", text: "Balances and transactions across accounts and entities, refreshed continuously." },
              { title: "Payments and collections", text: "Domestic and cross-border payments, virtual accounts and automated reconciliation." },
              { title: "Liquidity", text: "Sweeps, pooling and short-term investments, with forecasts drawn from the company's own data." },
              { title: "Trade", text: "Apply for and track letters of credit, guarantees and supply chain finance." },
              { title: "Currency", text: "Book and hedge foreign exchange, including forward rates locked for future payments." },
              { title: "Controls", text: "Approval workflows, user entitlements and a full audit trail." },
              { title: "Connectivity", text: "Mobile app, host-to-host files and APIs into ERP systems." },
            ],
          },
        ],
      },
    ],
    related: ["/banking/commercial-and-transaction", "/platforms/ledger", "/global-markets/fixed-income-currencies-commodities"],
  },

  "/platforms/ledger": {
    lead: "Shared-ledger technology for institutions: move money and securities between participants at any hour, and settle them against each other at the same moment.",
    sections: [
      {
        title: "Capabilities",
        blocks: [
          {
            points: [
              { title: "Programmable payments", text: "Payments that execute automatically when agreed conditions are met, between our institutional clients." },
              { title: "Delivery against payment", text: "Securities and cash exchanged in the same instant, removing settlement risk." },
              { title: "Tokenised assets", text: "Digital representations of funds, bonds and deposits that settle on the ledger." },
              { title: "Interoperability", text: "Connections to payment systems and other ledgers, so clients are not locked in." },
            ],
          },
          "C&S Ledger operates only within the permissions granted by the Reserve Bank of India, SEBI and the regulators of the other markets it serves. It is available to institutional clients only.",
        ],
      },
    ],
    related: ["/banking/securities-services", "/platforms/treasury", "/banking/commercial-and-transaction"],
  },

  "/platforms/assist": {
    lead: "An AI assistant that answers questions, finds information and completes routine tasks, for clients in our apps and for our own people at work.",
    sections: [
      {
        title: "For clients",
        blocks: [
          {
            list: [
              "Check balances, payments, holdings and order status in plain language.",
              "Explain a statement, a fee or a product.",
              "Find research and insights on a company or theme.",
              "Hand over to a person at any point, with the conversation so far.",
            ],
          },
        ],
      },
      {
        title: "For our people",
        blocks: [
          "Bankers, analysts and operations staff use the same assistant to summarise documents, draft materials, search internal knowledge and run routine checks, so more of their time goes to clients.",
        ],
      },
      {
        title: "Safeguards",
        blocks: [
          {
            list: [
              "It sees only the data the user is entitled to see.",
              "It does not give investment advice or move money without the user's explicit confirmation.",
              "Conversations are logged and reviewed for quality and compliance.",
              "Client data is not used to train models outside the firm.",
            ],
          },
        ],
      },
    ],
    related: ["/banking/consumer", "/advisory", "/legal/privacy"],
  },

  "/platforms/equity-plans": {
    lead: "Stock option and equity plan administration for listed companies and startups, and a clear view of what their equity is worth for every employee.",
    sections: [
      {
        title: "For companies",
        blocks: [
          {
            points: [
              { title: "Plan administration", text: "Grants, vesting, exercises and cancellations for ESOPs, RSUs and stock appreciation rights." },
              { title: "Cap table", text: "Shareholding records that stay accurate through funding rounds and buybacks." },
              { title: "Compliance and reporting", text: "Records for statutory registers, accounting and tax withholding." },
              { title: "Liquidity events", text: "Buybacks, secondary sales and listing, with our [equity capital markets](/investment-banking/equity-capital-markets) team." },
            ],
          },
        ],
      },
      {
        title: "For employees",
        blocks: [
          "Employees see their grants, vesting schedule and the estimated value of their equity, exercise in the app, and can move shares to a [Chetty & Son broking account](/global-markets/securities-broking) or speak to a [wealth manager](/wealth-management) about what to do next.",
        ],
      },
    ],
    related: ["/investment-banking/equity-capital-markets", "/wealth-management", "/global-markets/securities-broking"],
  },
};
