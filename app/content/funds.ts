/**
 * Funds managed by the two asset management subsidiaries. Fictional figures.
 * US funds are priced in US dollars; Indian schemes in rupees.
 */

export type Risk = "Low" | "Medium" | "High" | "Very High";

export type Fund = {
  id: string;
  name: string;
  manager: string;
  domicile: "United States" | "India";
  currency: "USD" | "INR";
  category: "Equity" | "Debt" | "Hybrid";
  type: string;
  code: string;
  objective: string;
  risk: { rating: Risk; description: string };
  /** Net assets, already formatted with units. */
  netAssets: string;
  expenseRatio: string;
  inception: string;
  benchmark: string;
  minimum: string;
  exitLoad: string;
  portfolioManager: { name: string; bio: string };
  holdings: { name: string; weight: number }[];
  allocation: { label: string; weight: number }[];
  /** Month-end NAVs, newest first, with any distribution paid in that month. */
  navHistory: { date: string; nav: number; distribution?: number }[];
};

const US_AMC = "Chetty & Son Asset Management, LLC";
const IN_AMC = "C&S Mutual Fund (India)";

export const funds: Fund[] = [
  {
    id: "value-fund",
    name: "Chetty & Son Value Fund",
    manager: US_AMC,
    domicile: "United States",
    currency: "USD",
    category: "Equity",
    type: "Large-cap value",
    code: "CS-VAL",
    objective:
      "Long-term growth of capital from a portfolio of 30 to 50 large US companies bought below our estimate of their intrinsic value. The fund looks for businesses with durable competitive positions and shareholder-minded management, and expects to hold most positions for five years or more. It may hold substantial cash when it cannot find enough at sensible prices.",
    risk: {
      rating: "Medium",
      description:
        "Large, established companies tend to move less than smaller ones, and the cash position cushions falls. The fund is still an equity fund: its value can drop sharply in a market decline and it suits investors with a horizon of at least five years.",
    },
    netAssets: "$12.5 billion",
    expenseRatio: "0.98%",
    inception: "January 15, 1985",
    benchmark: "S&P 500 Index",
    minimum: "$2,500",
    exitLoad: "1% if redeemed within 12 months",
    portfolioManager: { name: "A. Chetty", bio: "Has managed the fund since it opened in 1985." },
    holdings: [
      { name: "Harbor Mutual Insurance", weight: 9.8 },
      { name: "Great Plains Railway", weight: 8.5 },
      { name: "Lakeland Utilities", weight: 7.2 },
      { name: "Summit Financial Services", weight: 6.9 },
      { name: "Fairmont Industrial", weight: 6.1 },
      { name: "Keystone Manufacturing", weight: 5.5 },
      { name: "North Star Retail", weight: 5.2 },
      { name: "Bayfield Chemicals", weight: 4.8 },
      { name: "Regal Confections", weight: 4.1 },
      { name: "Patriot Homes", weight: 3.9 },
    ],
    allocation: [
      { label: "Financials", weight: 16.7 },
      { label: "Industrials", weight: 14.0 },
      { label: "Information technology", weight: 12.5 },
      { label: "Materials", weight: 10.3 },
      { label: "Consumer discretionary", weight: 9.3 },
      { label: "Utilities", weight: 7.2 },
      { label: "Real estate", weight: 3.9 },
      { label: "Cash and equivalents", weight: 26.1 },
    ],
    navHistory: [
      { date: "2026-11-30", nav: 161.42 },
      { date: "2026-10-31", nav: 158.87 },
      { date: "2026-09-30", nav: 157.06, distribution: 1.52 },
      { date: "2026-08-31", nav: 155.9 },
      { date: "2026-07-31", nav: 154.21 },
      { date: "2026-06-30", nav: 151.78, distribution: 1.5 },
    ],
  },
  {
    id: "enterprise-fund",
    name: "American Enterprise Fund",
    manager: US_AMC,
    domicile: "United States",
    currency: "USD",
    category: "Equity",
    type: "Focused equity",
    code: "CS-ENT",
    objective:
      "Long-term growth from a concentrated portfolio of 20 to 30 US companies with high returns on capital, little debt and room to reinvest their earnings. Because positions are large, a single holding can move the fund noticeably.",
    risk: {
      rating: "High",
      description:
        "Concentration means results can differ widely from the broad market in either direction. Suitable for investors who already own diversified funds and accept larger swings in value.",
    },
    netAssets: "$8.2 billion",
    expenseRatio: "1.10%",
    inception: "June 1, 1998",
    benchmark: "Russell 1000 Growth Index",
    minimum: "$5,000",
    exitLoad: "1% if redeemed within 12 months",
    portfolioManager: { name: "K. Chetty", bio: "Portfolio manager since 2009; previously an analyst on the Value Fund." },
    holdings: [
      { name: "Precision Components Inc.", weight: 12.1 },
      { name: "Evergreen Logistics", weight: 10.3 },
      { name: "Fairmont Industrial", weight: 9.5 },
      { name: "Westbridge Software", weight: 9.2 },
      { name: "Summit Financial Services", weight: 8.8 },
    ],
    allocation: [
      { label: "Industrials", weight: 31.9 },
      { label: "Information technology", weight: 21.3 },
      { label: "Health care", weight: 15.0 },
      { label: "Financials", weight: 8.8 },
      { label: "Cash and equivalents", weight: 23.0 },
    ],
    navHistory: [
      { date: "2026-11-30", nav: 224.18 },
      { date: "2026-10-31", nav: 219.6 },
      { date: "2026-09-30", nav: 216.35 },
      { date: "2026-08-31", nav: 213.02 },
      { date: "2026-07-31", nav: 210.45 },
      { date: "2026-06-30", nav: 205.61 },
    ],
  },
  {
    id: "global-fund",
    name: "Global Endeavor Fund",
    manager: US_AMC,
    domicile: "United States",
    currency: "USD",
    category: "Equity",
    type: "Global equity",
    code: "CS-GLB",
    objective:
      "Long-term growth from well-managed companies listed in developed and emerging markets. The fund invests where it finds value rather than by country weight, so its geographic mix can differ a great deal from its benchmark.",
    risk: {
      rating: "High",
      description:
        "Adds currency, political and liquidity risks to ordinary equity risk. Emerging-market holdings can be volatile. Suitable for long-term investors seeking international diversification.",
    },
    netAssets: "$5.1 billion",
    expenseRatio: "1.25%",
    inception: "March 22, 2005",
    benchmark: "MSCI ACWI Index",
    minimum: "$3,000",
    exitLoad: "None",
    portfolioManager: { name: "R. Menon", bio: "Portfolio manager since 2014; joined from the firm's Singapore research office." },
    holdings: [
      { name: "Westbridge Software", weight: 8.8 },
      { name: "Nordhafen Consumer AG", weight: 7.6 },
      { name: "Straits Pacific Logistics", weight: 6.9 },
    ],
    allocation: [
      { label: "Information technology", weight: 25.0 },
      { label: "Consumer staples", weight: 18.5 },
      { label: "Industrials", weight: 15.2 },
      { label: "Financials", weight: 12.8 },
      { label: "Health care", weight: 10.5 },
      { label: "Cash and equivalents", weight: 18.0 },
    ],
    navHistory: [
      { date: "2026-11-30", nav: 196.1 },
      { date: "2026-10-31", nav: 193.44 },
      { date: "2026-09-30", nav: 192.08 },
      { date: "2026-08-31", nav: 190.62 },
      { date: "2026-07-31", nav: 189.73 },
      { date: "2026-06-30", nav: 186.2 },
    ],
  },
  {
    id: "tax-saver",
    name: "C&S Tax Saver Fund (ELSS)",
    manager: IN_AMC,
    domicile: "India",
    currency: "INR",
    category: "Equity",
    type: "Equity linked savings scheme",
    code: "CSI-ELSS",
    objective:
      "Long-term capital growth from a diversified portfolio of Indian equities. As an equity linked savings scheme, each investment is locked in for three years from the date it is made. Investors who use the old tax regime may be able to claim a deduction for ELSS investments under Indian income-tax law; consult a tax adviser on your own position.",
    risk: {
      rating: "Very High",
      description:
        "Almost fully invested in equities, and the three-year lock-in means units cannot be redeemed early, even in a falling market. Suitable only for investors with a long horizon and a high tolerance for losses.",
    },
    netAssets: "₹28,400 crore",
    expenseRatio: "1.35% (regular plan)",
    inception: "April 1, 2010",
    benchmark: "Nifty 500 TRI",
    minimum: "₹500",
    exitLoad: "None; each investment is locked in for three years",
    portfolioManager: { name: "P. Natarajan", bio: "Fund manager since 2016; joined the Mumbai research team in 2008." },
    holdings: [
      { name: "Deccan Cement", weight: 8.5 },
      { name: "Konkan Power Transmission", weight: 7.9 },
      { name: "Shree Ganga Retail", weight: 7.1 },
      { name: "Kaveri Auto Components", weight: 6.8 },
      { name: "Narmada Specialty Chemicals", weight: 6.2 },
      { name: "Western Ghats Logistics", weight: 5.5 },
      { name: "Malabar Precision Tools", weight: 5.1 },
      { name: "Sahyadri Foods", weight: 4.9 },
      { name: "Godavari Engineering", weight: 4.4 },
      { name: "Vindhya Housing Finance", weight: 4.0 },
    ],
    allocation: [
      { label: "Industrials", weight: 21.8 },
      { label: "Financials", weight: 14.5 },
      { label: "Information technology", weight: 13.2 },
      { label: "Consumer discretionary", weight: 12.0 },
      { label: "Materials", weight: 10.6 },
      { label: "Utilities", weight: 7.9 },
      { label: "Cash and equivalents", weight: 20.0 },
    ],
    navHistory: [
      { date: "2026-11-30", nav: 102.37 },
      { date: "2026-10-31", nav: 99.84 },
      { date: "2026-09-30", nav: 98.12 },
      { date: "2026-08-31", nav: 97.5 },
      { date: "2026-07-31", nav: 95.6 },
      { date: "2026-06-30", nav: 93.94 },
    ],
  },
  {
    id: "capital-preservation",
    name: "C&S Capital Preservation Fund",
    manager: IN_AMC,
    domicile: "India",
    currency: "INR",
    category: "Debt",
    type: "Short duration fund",
    code: "CSI-SDF",
    objective:
      "Steady income with low volatility from high-quality Indian government securities, treasury bills and AAA-rated corporate bonds, keeping the portfolio's Macaulay duration between one and three years.",
    risk: {
      rating: "Low",
      description:
        "Short duration limits the effect of interest-rate changes, and the fund buys only the highest-rated issuers. NAV can still fall when rates rise or if an issuer is downgraded. Suitable for investors with a horizon of one to three years.",
    },
    netAssets: "₹15,800 crore",
    expenseRatio: "0.45% (regular plan)",
    inception: "July 10, 1992",
    benchmark: "CRISIL Short Duration Debt A-II Index",
    minimum: "₹1,000",
    exitLoad: "None",
    portfolioManager: { name: "L. Fernandes", bio: "Head of fixed income at C&S Mutual Fund (India) since 2015." },
    holdings: [
      { name: "Government of India dated securities (2028 to 2031 maturities)", weight: 41.6 },
      { name: "Treasury bills", weight: 18.4 },
      { name: "AAA-rated public sector undertaking bonds", weight: 21.7 },
      { name: "AAA-rated private corporate bonds", weight: 13.3 },
    ],
    allocation: [
      { label: "Government securities and treasury bills", weight: 60.0 },
      { label: "AAA-rated corporate bonds", weight: 35.0 },
      { label: "Cash and equivalents", weight: 5.0 },
    ],
    navHistory: [
      { date: "2026-11-30", nav: 118.06 },
      { date: "2026-10-31", nav: 117.42 },
      { date: "2026-09-30", nav: 116.81 },
      { date: "2026-08-31", nav: 116.17 },
      { date: "2026-07-31", nav: 115.53 },
      { date: "2026-06-30", nav: 114.9 },
    ],
  },
  {
    id: "stable-growth",
    name: "C&S Stable Growth Fund",
    manager: IN_AMC,
    domicile: "India",
    currency: "INR",
    category: "Hybrid",
    type: "Balanced advantage fund",
    code: "CSI-BAF",
    objective:
      "Long-term growth with smaller falls than a pure equity fund, by moving between Indian equities and high-quality debt. Net equity exposure ranges from 30% to 80% and is reduced when valuations are high.",
    risk: {
      rating: "Medium",
      description:
        "The debt portion and the valuation-based allocation reduce, but do not remove, equity market risk. The debt portion carries interest-rate and credit risk. Suitable for investors who want equity growth with a steadier ride.",
    },
    netAssets: "₹9,700 crore",
    expenseRatio: "0.85% (regular plan)",
    inception: "October 5, 1995",
    benchmark: "CRISIL Hybrid 50+50 - Moderate Index",
    minimum: "₹2,000",
    exitLoad: "0.5% if redeemed within 6 months",
    portfolioManager: { name: "D. Shah", bio: "Fund manager since 2019; sets the equity allocation with the Mumbai investment committee." },
    holdings: [
      { name: "Government of India dated securities", weight: 22.4 },
      { name: "Deccan Cement", weight: 6.2 },
      { name: "Konkan Power Transmission", weight: 5.1 },
    ],
    allocation: [
      { label: "Equity", weight: 55.0 },
      { label: "Debt", weight: 40.0 },
      { label: "Cash and equivalents", weight: 5.0 },
    ],
    navHistory: [
      { date: "2026-11-30", nav: 141.25, distribution: 1.1 },
      { date: "2026-10-31", nav: 139.9 },
      { date: "2026-09-30", nav: 138.66 },
      { date: "2026-08-31", nav: 138.02, distribution: 1.05 },
      { date: "2026-07-31", nav: 136.74 },
      { date: "2026-06-30", nav: 135.4 },
    ],
  },
];

export const getFund = (id: string) => funds.find((f) => f.id === id);
