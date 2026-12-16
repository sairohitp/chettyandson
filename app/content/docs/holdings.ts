import type { Block, Doc } from "../doc";
import { funds } from "../original/funds";
import { operatingCompanies } from "../original/operatingCompanies";

/**
 * Share prices, market capitalisations, ISINs, exchange codes, financial statements, NAVs, assets under management,
 * expense ratios and fund holdings from the original design are kept in content/original but not shown: published on
 * a live website they would read as audited figures, and none has been confirmed. Set this to true once the firm has
 * confirmed them.
 */
export const SHOW_UNCONFIRMED_FIGURES = false;

const companyPath = (id: string) => `/investments/operating-companies/${id}`;
const fundPath = (id: string) => `/investments/mutual-funds/${id}`;

export const COMPANY_PAGES = operatingCompanies.map((c) => ({ path: companyPath(c.id), title: c.name, summary: c.brief }));
export const FUND_PAGES = funds.map((f) => ({ path: fundPath(f.id), title: f.name, summary: `${f.schemeType}. Risk: ${f.riskProfile.rating}.` }));

const inr = (n: number) => n.toLocaleString("en-IN");

function companyDoc(c: (typeof operatingCompanies)[number]): Doc {
  const figures: Doc["sections"] = SHOW_UNCONFIRMED_FIGURES
    ? [
        {
          title: "Stock information",
          blocks: [
            {
              facts: [
                ["ISIN", c.stockInfo.isin],
                ["BSE / NSE", `${c.stockInfo.bseTicker} / ${c.stockInfo.nseTicker}`],
                ["Market capitalisation", c.tradingData.marketCap],
                ["52-week range", `${c.tradingData.week52Low} to ${c.tradingData.week52High}`],
              ],
            },
          ],
        },
        {
          title: "Profit and loss",
          blocks: [{ table: { head: ["Year", "Revenue (₹ Cr)", "Net income (₹ Cr)"], numeric: [1, 2], rows: c.pnl.map((r) => [r.year, inr(r.revenue), inr(r.netIncome)]) } }],
        },
      ]
    : [];
  return {
    lead: c.brief,
    sections: [
      { title: "About", blocks: [c.about] },
      { title: "Operations", blocks: [c.operations] },
      { title: "At a glance", blocks: [{ facts: [["Sector", c.stockInfo.sector], ["Owner", "Chetty & Son, as a principal operating company"], ["Managed by", "Its own management team, with significant autonomy"]] }] },
      ...(c.capitalHistory.length ? [{ title: "Capital history", blocks: [{ table: { head: ["Year", "Event"], rows: c.capitalHistory.map((h) => [String(h.year), h.description]) } }] as Block[] }] : []),
      ...figures,
      // The original listed addresses at each company's own domain (such as apexinsurance.com), which the firm has not
      // confirmed it owns; investors write to the group's Investor Relations team instead.
      { title: "Investor contact", blocks: [{ contacts: [{ title: "Investor Relations", text: `Shareholder and analyst questions about ${c.name}.`, box: "ir" }] }] },
    ],
    related: ["/investments/operating-companies", ...operatingCompanies.filter((o) => o.id !== c.id).slice(0, 2).map((o) => companyPath(o.id))],
    contact: { team: "Investor relations", box: "ir" },
  };
}

function fundDoc(f: (typeof funds)[number]): Doc {
  const figures: Doc["sections"] = SHOW_UNCONFIRMED_FIGURES
    ? [
        { title: "Fund figures", blocks: [{ facts: [["NAV", f.nav], ["Assets under management", f.aum], ["Expense ratio", f.expenseRatio]] }] },
        { title: "Top holdings", blocks: [{ table: { head: ["Holding", "Weight, %"], numeric: [1], rows: f.holdings.map((h) => [h.name, h.percentage.toFixed(1)]) } }] },
        { title: "Sector allocation", blocks: [{ table: { head: ["Sector", "Weight, %"], numeric: [1], rows: f.sectorAllocation.map((h) => [h.sector, h.percentage.toFixed(1)]) } }] },
      ]
    : [];
  return {
    lead: f.objective,
    sections: [
      {
        title: "Fund facts",
        blocks: [
          {
            facts: [
              ["Category", `${f.category}: ${f.schemeType}`],
              ["Benchmark", f.benchmark],
              ["Inception", f.inceptionDate],
              ["Minimum investment", f.minInvestment],
              ["Exit load", f.exitLoad],
            ],
          },
        ],
      },
      { title: "Risk profile", blocks: [{ facts: [["Risk rating", f.riskProfile.rating]] }, f.riskProfile.description] },
      { title: "Fund manager", blocks: [{ points: [{ title: f.fundManager.name, icon: "user-check", text: f.fundManager.bio }] }] },
      ...figures,
      {
        title: "Documents",
        blocks: [
          { docs: [{ title: `${f.name}: monthly factsheet` }, { title: "Scheme Information Document (SID / KIM / SAI)" }, { title: "Account Application Form" }] },
          { note: "Mutual fund investments are subject to market risks; read all scheme-related documents carefully. Past performance is not indicative of future results." },
        ],
      },
    ],
    related: ["/investments/mutual-funds", "/investor-relations/nav-and-dividends", "/investor-relations/downloads"],
    contact: { team: "Investor relations", box: "ir" },
  };
}

const byCategory = (cat: string) => funds.filter((f) => f.category === cat).map((f) => fundPath(f.id));

/** The original exchange profiles, with facts checked against CME Group's histories. */
const EXCHANGES: { id: string; name: string; description: string; history: string; products: [string, string][] }[] = [
  {
    id: "cme",
    name: "Chicago Mercantile Exchange (CME)",
    description: "The Chicago Mercantile Exchange is one of the world's leading and most diverse derivatives marketplaces. It provides a platform for managing risk and capturing opportunities across a wide range of asset classes.",
    history: "Founded in 1898 as the Chicago Butter and Egg Board, the CME has a long history of innovation. It pioneered financial futures in the 1970s and launched the first electronic trading platform, Globex, in 1992, transforming the industry.",
    products: [
      ["Interest rate futures", "Benchmark products such as SOFR futures, which replaced Eurodollar futures in 2023, used to manage short-term interest rate risk."],
      ["Equity index futures", "Futures on major indices such as the S&P 500 (E-mini) and Nasdaq-100."],
      ["Foreign exchange (FX) futures", "A comprehensive suite of futures on major global currencies."],
      ["Agricultural futures", "Products including Live Cattle and Lean Hogs futures."],
    ],
  },
  {
    id: "cbot",
    name: "Chicago Board of Trade (CBOT)",
    description: "The Chicago Board of Trade, part of CME Group, is a premier marketplace for agricultural and financial futures. It is the global benchmark for key agricultural commodities and U.S. Treasury futures.",
    history: "Established in 1848, the CBOT is one of the world's oldest futures and options exchanges. It initially focused on agricultural commodities like corn, wheat, and soybeans, and later expanded into financial products, most notably U.S. Treasury bond futures.",
    products: [
      ["Agricultural futures and options", "Global benchmarks for corn, soybeans, wheat, and oats."],
      ["U.S. Treasury futures and options", "The world's most liquid market for managing U.S. interest rate risk, including 2, 5, 10, and 30-year Treasury futures."],
      ["Equity index futures", "Includes futures on the Dow Jones Industrial Average (DJIA)."],
    ],
  },
  {
    id: "nymex",
    name: "New York Mercantile Exchange (NYMEX)",
    description: "The New York Mercantile Exchange is the world's foremost commodity exchange for energy products. It provides a transparent and efficient marketplace for the trading of energy futures and options, serving as a global benchmark for energy pricing.",
    history: "NYMEX was founded in 1872 by a group of dairy merchants. In 1978 it introduced the heating oil futures contract, its first successful energy product. This was followed by the landmark West Texas Intermediate (WTI) crude oil futures in 1983, which remains a global benchmark for crude oil.",
    products: [
      ["Crude oil futures (WTI)", "One of the world's most liquid and actively traded crude oil contracts."],
      ["Natural gas futures (Henry Hub)", "The pricing benchmark for the North American natural gas market."],
      ["Refined products", "Includes futures for gasoline (RBOB) and heating oil."],
      ["Platinum and palladium", "Benchmark futures for platinum group metals."],
    ],
  },
  {
    id: "comex",
    name: "Commodity Exchange, Inc. (COMEX)",
    description: "COMEX is the world's leading futures and options market for trading metals. It provides a regulated and liquid venue for price discovery and risk management in the global metals industry.",
    history: "COMEX was formed in 1933 through the merger of four smaller exchanges. It quickly became the primary marketplace for metals trading in the U.S. The launch of the gold futures contract in 1974, as private gold ownership became legal again in the United States, established COMEX as the global benchmark for gold pricing.",
    products: [
      ["Gold futures and options", "The world's benchmark gold futures contract."],
      ["Silver futures and options", "The most liquid and actively traded silver contract globally."],
      ["Copper futures and options", "The leading benchmark for the global copper industry."],
      ["Aluminium futures", "Futures contracts for managing aluminium price risk."],
    ],
  },
];

export const EXCHANGE_PAGES = EXCHANGES.map((e) => ({ path: `/markets/${e.id}`, title: e.id.toUpperCase(), summary: e.name }));

export const holdingDocs: Record<string, Doc> = {
  "/investments/operating-companies": {
    lead: "Chetty & Son is a holding company for a diverse range of subsidiary businesses. Each company operates with significant autonomy under the direction of its own management team. Below is a list of our principal operating companies.",
    sections: [
      { title: "Principal operating companies", blocks: [{ pages: operatingCompanies.map((c) => companyPath(c.id)) }] },
      { title: "How we own businesses", blocks: ["We buy businesses to keep them. Managers run their companies; the corporate office allocates capital and holds them to the firm's standards of integrity. For reports related to specific subsidiaries, such as our energy presentations, please refer to the respective company's official communications."] },
    ],
    related: ["/investments/equity-investments", "/about/investment-philosophy", "/investor-relations"],
    contact: { team: "Investor relations", box: "ir" },
  },
  ...Object.fromEntries(operatingCompanies.map((c) => [companyPath(c.id), companyDoc(c)])),

  "/investments/mutual-funds": {
    lead: "We offer a select range of mutual funds managed according to our core philosophy of long-term value investing. These funds provide a straightforward way for investors to partner with us.",
    sections: [
      { title: "Equity schemes", blocks: [{ pages: byCategory("Equity") }] },
      { title: "Debt schemes", blocks: [{ pages: byCategory("Debt") }] },
      { title: "Hybrid schemes", blocks: [{ pages: byCategory("Hybrid") }] },
      {
        title: "Compare our funds",
        blocks: [
          {
            table: {
              head: ["Fund", "Category", "Risk", "Benchmark", "Minimum"],
              rows: funds.map((f) => [`[${f.name}](${fundPath(f.id)})`, f.category, f.riskProfile.rating, f.benchmark, f.minInvestment]),
            },
          },
          { note: "Before investing, consider the funds' investment objectives, risks, charges, and expenses. Each fact sheet lists the documents that contain this and other information. Read them carefully." },
        ],
      },
    ],
    related: ["/investor-relations/nav-and-dividends", "/investor-relations/downloads", "/asset-management"],
    contact: { team: "Investor relations", box: "ir" },
  },
  ...Object.fromEntries(funds.map((f) => [fundPath(f.id), fundDoc(f)])),

  "/investor-relations/nav-and-dividends": {
    heading: "NAV & Dividends",
    lead: "This section provides historical data for our funds' Net Asset Value (NAV) and dividend distributions. The NAV represents the per-unit market value of the fund.",
    sections: [
      {
        title: "NAV and dividend history",
        blocks: SHOW_UNCONFIRMED_FIGURES
          ? [
              {
                table: {
                  head: ["Fund", "Date", "NAV ($)", "Dividend per unit ($)"],
                  numeric: [2, 3],
                  rows: [
                    ["Chetty & Son Value Fund", "31 Jul 2024", "154.21", "1.50"],
                    ["C&S Stable Growth Fund", "31 Jul 2024", "112.89", "0.75"],
                    ["Global Endeavor Fund", "31 Jul 2024", "210.45", "-"],
                    ["Chetty & Son Value Fund", "30 Jun 2024", "151.78", "-"],
                    ["C&S Stable Growth Fund", "30 Jun 2024", "111.95", "-"],
                    ["Global Endeavor Fund", "30 Jun 2024", "205.61", "-"],
                    ["Chetty & Son Value Fund", "31 Mar 2024", "148.02", "1.48"],
                    ["C&S Stable Growth Fund", "31 Mar 2024", "110.50", "0.72"],
                  ],
                },
              },
            ]
          : ["NAVs and dividend history are sent on request while published figures are being confirmed. Write to Investor Relations, or see each fund's fact sheet.", { pages: funds.map((f) => fundPath(f.id)) }],
      },
      { title: "Notes", blocks: [{ note: "Past performance is not indicative of future results. NAVs fluctuate with market conditions. Dividend data reflects the payout for a specific record date and may not be representative of future distributions." }] },
    ],
    related: ["/investments/mutual-funds", "/investor-relations/downloads", "/investor-relations"],
  },

  ...Object.fromEntries(
    EXCHANGES.map((e) => [
      `/markets/${e.id}`,
      {
        heading: e.name,
        lead: e.description,
        sections: [
          { title: "History and innovation", blocks: [e.history] },
          { title: "Key products", blocks: [{ table: { head: ["Product", "Description"], rows: e.products } }] },
          { title: "Market data and access", blocks: ["CME, CBOT, NYMEX and COMEX are owned and operated by CME Group. Official contract specifications, market data and the product slate are published at [cmegroup.com](https://www.cmegroup.com). Clients reach these markets through our [Global Markets](/global-markets) desks and [C&S Terminal](/platforms/terminal)."] },
        ],
        related: ["/markets", ...EXCHANGES.filter((o) => o.id !== e.id).map((o) => `/markets/${o.id}`)],
        contact: { team: "Exchange partnerships", box: "partnerships" },
      } satisfies Doc,
    ]),
  ),
};
