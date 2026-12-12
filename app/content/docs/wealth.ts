import type { Doc } from "../doc";

/** Wealth management, asset management and private markets. */
export const wealthDocs: Record<string, Doc> = {
  "/wealth-management": {
    lead: "We manage the wealth of individuals and families as one balance sheet: investments, borrowing, the family business and what passes to the next generation.",
    sections: [
      {
        title: "What we do",
        blocks: [
          {
            points: [
              { title: "Investment management", text: "Discretionary and advisory portfolios across listed equities, bonds, funds and private markets, built around each client's goals and limits." },
              { title: "Private banking", text: "Lending against portfolios and property, deposits and everyday banking. See [Private Banking](/wealth-management/private-banking)." },
              { title: "Family office services", text: "Governance, succession, philanthropy, consolidated reporting and concierge. See [Family Office Services](/wealth-management/family-office)." },
              { title: "Access to the whole firm", text: "Founders and promoters reach our [investment bankers](/investment-banking) for liquidity events, and our [private markets](/private-markets) team for co-investments." },
            ],
          },
        ],
      },
      {
        title: "How we work with clients",
        blocks: [
          {
            steps: [
              "We start with the family: who depends on the wealth, what it is for, and what must never be put at risk.",
              "We agree an investment policy in writing, including return objectives, liquidity needs, limits and how we are paid.",
              "We build and run the portfolio, and report on all assets, including those held elsewhere, in one statement.",
              "We review the policy each year and whenever the family's circumstances change.",
            ],
          },
        ],
      },
      {
        title: "Plan with compounding",
        blocks: [
          "Use the calculator to see how a starting amount and a monthly addition grow at an assumed annual return. It is arithmetic, not a forecast: real returns vary from year to year and can be negative.",
          { widget: "growth-calculator" },
        ],
      },
    ],
    related: ["/wealth-management/family-office", "/asset-management", "/insights/wealth-and-family"],
  },

  "/wealth-management/private-banking": {
    lead: "Banking arranged around a family's whole balance sheet, so that liquidity is there when an opportunity or obligation arrives.",
    sections: [
      {
        title: "Services",
        blocks: [
          {
            points: [
              { title: "Loans against securities", text: "Liquidity against listed shares, bonds and fund units without selling them." },
              { title: "Property finance", text: "Loans for homes and commercial property, in India and abroad." },
              { title: "Promoter financing", text: "Structured lending to promoters against holdings in their own companies, within regulatory limits." },
              { title: "Deposits and cash management", text: "Accounts, deposits and payments for individuals, family trusts and holding companies." },
              { title: "Global banking", text: "Remittances and investments abroad within the Liberalised Remittance Scheme, and banking for non-resident Indians." },
            ],
          },
        ],
      },
    ],
    related: ["/wealth-management", "/banking/consumer", "/wealth-management/family-office"],
  },

  "/wealth-management/family-office": {
    lead: "For families who want the governance and capabilities of a single family office without building one, and for families with an office who want a partner.",
    sections: [
      {
        title: "Services",
        blocks: [
          {
            points: [
              { title: "Governance", text: "Family constitutions, family councils and investment committees, and the policies that let them decide well." },
              { title: "Succession and estate", text: "Wills, private trusts and the transfer of the family business, with the family's lawyers and tax advisers." },
              { title: "Consolidated reporting", text: "One view of every asset the family owns, wherever it is held." },
              { title: "Direct investing", text: "Sourcing, diligence and monitoring of direct and co-investments." },
              { title: "Philanthropy", text: "Setting up foundations and trusts, choosing causes and measuring results." },
              { title: "Next generation", text: "Education in finance and stewardship for younger family members." },
              { title: "Concierge", text: "Help with property, art, education, travel and relocation." },
            ],
          },
        ],
      },
      {
        title: "We run our own",
        blocks: [
          "Chetty & Son is itself governed by a family office, with an investment committee, a chief investment officer and a team of analysts. The structures we recommend are the ones we use. See [Ownership & Governance](/about/governance).",
        ],
      },
    ],
    related: ["/about/governance", "/wealth-management", "/insights/articles/why-families-set-up-a-family-office"],
  },

  "/asset-management": {
    lead: "Portfolios for institutions and individuals in Indian and global public markets, managed by investment teams that each own their process and their results.",
    sections: [
      {
        title: "Strategies",
        blocks: [
          {
            points: [
              { title: "Indian equities", text: "Large-cap, flexi-cap, mid- and small-cap, and sector strategies, built on our own company research." },
              { title: "Fixed income", text: "Liquidity, short-duration, credit and government bond strategies." },
              { title: "Multi-asset", text: "Allocation across equities, bonds, gold and international assets." },
              { title: "Global equities", text: "International portfolios for Indian investors who want to diversify beyond India." },
              { title: "Quantitative", text: "Systematic strategies that use data and models to select and weight securities." },
            ],
          },
          "Strategies are offered through the vehicles our registrations permit, such as portfolio management services, alternative investment funds and segregated mandates. Details of each, including fees, are provided in its offer documents.",
        ],
      },
      {
        title: "Investment discipline",
        blocks: [
          "Every strategy has a written process, risk limits and a benchmark that the investment committee approves. Performance is reported against that benchmark after fees, including in periods when it is unflattering.",
        ],
      },
    ],
    related: ["/private-markets", "/research", "/banking/securities-services"],
  },

  "/private-markets": {
    lead: "We invest in companies and assets that are not listed, for our own account and for clients who invest alongside us.",
    sections: [
      {
        title: "Strategies",
        blocks: [
          {
            points: [
              { title: "Private equity", text: "Buyout, growth and early-stage investments in Indian companies. See [Private Equity](/private-markets/private-equity)." },
              { title: "Private credit", text: "Direct lending, structured credit and special situations. See [Private Credit](/private-markets/private-credit)." },
              { title: "Real assets", text: "Real estate, infrastructure and agricultural assets. See [Real Assets](/private-markets/real-assets)." },
            ],
          },
        ],
      },
      {
        title: "Investing alongside clients",
        blocks: [
          "The firm commits its own capital to the strategies it manages, so our interests and our investors' move together. Qualified clients can also co-invest directly in individual transactions. See [Co-investing, explained](/insights/articles/co-investing-explained).",
        ],
      },
    ],
    related: ["/asset-management", "/wealth-management/family-office", "/insights/private-capital"],
  },

  "/private-markets/private-equity": {
    lead: "Control and significant minority investments in Indian companies, with an operating team that works alongside management.",
    sections: [
      {
        title: "What we invest in",
        blocks: [
          {
            points: [
              { title: "Buyouts", text: "Majority investments in established businesses, often family-owned companies at a succession point or divisions of larger groups." },
              { title: "Growth equity", text: "Minority investments that fund expansion, acquisitions or a move to professional management." },
              { title: "Venture", text: "Early-stage investments in technology companies with founders building for India and beyond." },
              { title: "Impact", text: "Companies whose growth delivers measurable social or environmental results, held to the same return standards." },
            ],
          },
        ],
      },
      {
        title: "Building value",
        blocks: [
          "Returns should come from making companies better, not from leverage. Our operating partners and our [Strategy & Advisory](/advisory) practice work with management on pricing, procurement, technology, talent and governance, and our bankers help with acquisitions and, eventually, the listing or sale.",
        ],
      },
    ],
    related: ["/private-markets/private-credit", "/investment-banking", "/advisory"],
  },

  "/private-markets/private-credit": {
    lead: "Lending to companies and projects that need flexibility a bank loan or bond cannot give.",
    sections: [
      {
        title: "Strategies",
        blocks: [
          {
            points: [
              { title: "Direct lending", text: "Senior and unitranche loans to mid-sized companies for growth, acquisitions and refinancing." },
              { title: "Structured credit", text: "Financing secured on specific assets, receivables or cash flows, including promoter and holding company financing." },
              { title: "Special situations", text: "Capital for companies in transition, including rescue financing and acquisitions of stressed loans." },
              { title: "Real estate credit", text: "Construction and last-mile funding for residential and commercial projects." },
            ],
          },
          "Underwriting starts with the downside: what the loan is secured on, what the borrower can repay if plans slip, and how quickly we can act if they do. See [Private credit, explained](/insights/articles/private-credit-explained).",
        ],
      },
    ],
    related: ["/private-markets/private-equity", "/investment-banking/debt-capital-markets", "/private-markets/real-assets"],
  },

  "/private-markets/real-assets": {
    lead: "Long-lived physical assets that produce income: buildings, infrastructure and land.",
    sections: [
      {
        title: "Sectors",
        blocks: [
          {
            points: [
              { title: "Real estate", text: "Residential, office, logistics and retail property in Indian cities, starting in Chennai, Mumbai, Bengaluru and Delhi." },
              { title: "Infrastructure", text: "Renewable power, roads, data centres and other assets with long-term contracted revenue." },
              { title: "Agriculture", text: "Vineyards and agricultural land, including in Italy." },
            ],
          },
        ],
      },
      {
        title: "Approach",
        blocks: [
          "We buy assets we understand, in places we know, and hold them long enough for good management to show in the income they produce.",
        ],
      },
    ],
    related: ["/private-markets", "/private-markets/private-credit", "/wealth-management/family-office"],
  },
};
