import type { Doc } from "../doc";

export const referenceDocs: Record<string, Doc> = {
  "/reference": {
    lead: "Fees, trading hours, policies and notices for investors in our funds and shareholders of Chetty & Son, Inc.",
    sections: [
      { title: "Resources", blocks: [{ pages: ["/reference/fees", "/reference/how-to-invest", "/reference/holidays", "/reference/memberships", "/reference/tools"] }] },
      { title: "Rules and notices", blocks: [{ pages: ["/reference/policies", "/reference/filings", "/reference/notices", "/reference/guidance", "/reference/position-limits", "/reference/registrar-advisories"] }] },
    ],
  },

  "/reference/how-to-invest": {
    heading: "How to Invest in Our Funds",
    lead: "You can invest in our funds through a registered intermediary or, in India, directly with the asset management company. We do not sell funds through unregistered agents.",
    sections: [
      {
        title: "US funds",
        blocks: [
          {
            steps: [
              "Open an account with a registered broker-dealer or investment platform that offers our funds.",
              "Read the fund's prospectus, which describes its objective, risks and costs.",
              "Place your order through the platform. The price is the net asset value calculated after your order is received.",
            ],
          },
          "You can check a broker or adviser on FINRA's [BrokerCheck](https://brokercheck.finra.org/) or the SEC's [Investment Adviser Public Disclosure](https://adviserinfo.sec.gov/) site.",
        ],
      },
      {
        title: "Indian schemes",
        blocks: [
          {
            steps: [
              "Complete KYC once, with your PAN and proof of address, through any KYC registration agency, distributor or the asset management company.",
              "Choose a plan. The direct plan is bought from the asset management company and has a lower expense ratio, because no distributor commission is paid. The regular plan is bought through a distributor.",
              "If you use a distributor, check that they hold a valid AMFI Registration Number (ARN). The [AMFI website](https://www.amfiindia.com/) lists registered distributors.",
              "Read the Scheme Information Document and Key Information Memorandum before investing.",
            ],
          },
        ],
      },
      {
        title: "Fees and minimums",
        blocks: ["Expense ratios, minimum investments and exit loads for every fund are listed on the [Fees](/reference/fees) page."],
      },
    ],
    related: ["/funds", "/reference/guidance"],
  },

  "/reference/memberships": {
    heading: "Registrations and Market Access",
    lead: "Chetty & Son is not a member of any stock or futures exchange. This page explains how our businesses are registered and how they reach the markets they trade.",
    sections: [
      {
        title: "Registrations",
        blocks: [
          {
            table: {
              head: ["Entity", "Registration"],
              rows: [
                ["Chetty & Son Asset Management, LLC", "Registered with the US Securities and Exchange Commission as an investment adviser. Manages the three US funds, which are registered under the Investment Company Act of 1940."],
                ["C&S Mutual Fund (India)", "A mutual fund operating under the SEBI (Mutual Funds) Regulations, 1996, with its own asset management company and trustee company."],
                ["Chetty & Son, Inc.", "A holding company whose shares are listed on the New York Stock Exchange."],
              ],
            },
          },
          { note: "These entities are fictional. They do not appear in any regulator's register." },
        ],
      },
      {
        title: "Market access",
        blocks: [
          "Equity orders are executed through registered brokers chosen by our best execution committee. Futures are executed and cleared through a futures commission merchant. See [Exchange Access](/exchange-access).",
        ],
      },
    ],
    related: ["/exchange-access", "/reference/filings"],
  },

  "/reference/tools": {
    heading: "Tools & Resources",
    lead: "Free public tools for checking who you are dealing with and for reading company and fund filings.",
    sections: [
      {
        title: "United States",
        blocks: [
          {
            links: [
              { href: "https://brokercheck.finra.org/", title: "FINRA BrokerCheck", text: "Registration and disciplinary history of brokers and brokerage firms." },
              { href: "https://adviserinfo.sec.gov/", title: "SEC Investment Adviser Public Disclosure", text: "Form ADV filings of registered investment advisers." },
              { href: "https://www.sec.gov/edgar/search/", title: "SEC EDGAR full-text search", text: "Company and fund filings, such as 10-Ks, prospectuses and 13Fs." },
              { href: "https://www.investor.gov/", title: "Investor.gov", text: "The SEC's site for individual investors, with guides and calculators." },
            ],
          },
        ],
      },
      {
        title: "India",
        blocks: [
          {
            links: [
              { href: "https://www.sebi.gov.in/intermediaries.html", title: "SEBI registered intermediaries", text: "Check whether an adviser, broker or other intermediary is registered with SEBI." },
              { href: "https://www.amfiindia.com/", title: "Association of Mutual Funds in India", text: "Scheme NAVs, distributor search and investor education." },
              { href: "https://scores.sebi.gov.in/", title: "SEBI SCORES", text: "SEBI's online system for lodging and tracking complaints." },
            ],
          },
        ],
      },
      { title: "Our calculators", blocks: ["The growth calculator used in our courses is on the [Analytic & Trading Tools](/education/tools) page."] },
    ],
  },

  "/reference/policies": {
    heading: "Rulebooks",
    lead: "Summaries of the main policies that govern how our investment staff work. Full policies are available to fund shareholders on request.",
    sections: [
      {
        title: "Policies",
        blocks: [
          {
            facts: [
              ["Code of ethics", "Requires staff to put clients' interests first, report personal holdings, and pre-clear personal trades."],
              ["Best execution", "Sets how brokers are chosen and how the quality of execution is reviewed each quarter."],
              ["Trade allocation", "Requires orders for several funds to be allocated fairly at the average price, by a rule set before trading."],
              ["Proxy voting", "We vote every proxy for the companies our funds own, in the interest of fund shareholders. US funds report their votes each year on Form N-PX."],
              ["Valuation", "Sets how holdings are priced each day, and who decides the price when no market price is available."],
              ["Liquidity risk management", "Classifies each holding by how quickly it could be sold, as required for the US funds by SEC Rule 22e-4."],
              ["Derivatives risk management", "Limits the use of derivatives by the US funds in line with SEC Rule 18f-4."],
              ["Business continuity", "Each office can operate from another location, and key systems are tested for recovery twice a year."],
            ],
          },
        ],
      },
      { title: "Requests", blocks: ["Write to [compliance@chettyandson.example](mailto:compliance@chettyandson.example) for the full text of any policy."] },
    ],
    related: ["/markets", "/reference/filings"],
  },

  "/reference/filings": {
    heading: "Rule Filings",
    lead: "The regulatory filings our advisers and funds make, and what each contains.",
    sections: [
      {
        title: "United States",
        blocks: [
          {
            table: {
              head: ["Filing", "Who files", "What it contains"],
              rows: [
                ["Form ADV", "Chetty & Son Asset Management, LLC", "The adviser's registration, including a plain-language brochure about its services, fees and conflicts."],
                ["Form 13F", "Chetty & Son Asset Management, LLC", "Quarterly list of US-listed equity holdings, filed within 45 days of each quarter end by managers with at least $100 million in such securities."],
                ["Form N-PORT", "Each US fund", "Monthly portfolio holdings reports."],
                ["Form N-CSR", "Each US fund", "Shareholder reports with financial statements, certified by fund officers."],
                ["Form N-CEN", "Each US fund", "An annual report of census-type information about the fund."],
                ["Form N-PX", "Each US fund", "An annual record of how the fund voted on proxy matters."],
              ],
            },
          },
        ],
      },
      {
        title: "India",
        blocks: [
          {
            table: {
              head: ["Disclosure", "What it contains"],
              rows: [
                ["Monthly portfolio", "The full holdings of each scheme, published within ten days of each month end."],
                ["Half-yearly financial results", "Unaudited results of each scheme for each half-year."],
                ["Annual report", "Audited accounts of each scheme, sent to unitholders."],
              ],
            },
          },
          { note: "Chetty & Son and its funds are fictional, so these filings are not available from any regulator." },
        ],
      },
    ],
    related: ["/investors/sec-filings", "/reference/policies"],
  },

  "/reference/notices": {
    heading: "Notices to Investors",
    lead: "Formal notices to investors in our funds, newest first.",
    sections: [
      {
        title: "Notices",
        blocks: [
          {
            table: {
              head: ["Date", "Fund", "Notice"],
              rows: [
                ["November 20, 2026", "All Indian schemes", "No NAV will be declared on days when Indian stock exchanges are closed for trading holidays."],
                ["June 2, 2026", "C&S Stable Growth Fund", "The benchmark changed to the CRISIL Hybrid 50+50 - Moderate Index, which better matches the fund's balanced advantage strategy. The fund's investment objective did not change."],
                ["April 30, 2026", "All US funds", "Updated prospectuses and statements of additional information are available on request."],
              ],
            },
          },
          { note: "Notices are also sent to registered investors by email or post. Write to [ir@chettyandson.example](mailto:ir@chettyandson.example) to request a copy." },
        ],
      },
    ],
    related: ["/reference/registrar-advisories", "/funds"],
  },

  "/reference/guidance": {
    heading: "Regulatory Guidance for Investors",
    lead: "Plain guidance on the checks and records that protect your investments.",
    sections: [
      {
        title: "Know your customer",
        blocks: ["Every investor must complete KYC before investing. In India this is done once with a KYC registration agency and is valid across fund houses. Keep your address, mobile number and email up to date, because notices and transaction confirmations are sent to them."],
      },
      {
        title: "Nominations",
        blocks: ["Name a nominee for each Indian folio, or formally opt out. A nomination makes it far simpler for your family to claim your units. US accounts can name transfer-on-death beneficiaries where the account type allows it."],
      },
      {
        title: "Verifying who you deal with",
        blocks: ["Check that any adviser, distributor or broker is registered before you invest through them. The links are on [Tools & Resources](/reference/tools). How to check that a message is really from us is explained in [Our Name and Reputation](/insights/our-name)."],
      },
      {
        title: "Complaints",
        blocks: [
          {
            steps: [
              "Raise the complaint with us first. Our three levels of escalation are listed on the [Contact](/contact) page.",
              "If you are an investor in an Indian scheme and are not satisfied, you can lodge a complaint on [SEBI SCORES](https://scores.sebi.gov.in/), and then pursue online dispute resolution through the [SMART ODR portal](https://smartodr.in/).",
              "Investors in US funds can submit a complaint or tip to the SEC through [Investor.gov](https://www.investor.gov/).",
            ],
          },
        ],
      },
    ],
    related: ["/reference/how-to-invest", "/contact"],
  },

  "/reference/position-limits": {
    heading: "Position Limits",
    lead: "Exchanges and regulators limit the size of derivatives positions any one trader may hold. This page explains the limits that apply to our futures trading and how we monitor them.",
    sections: [
      {
        title: "Limits that apply to us",
        blocks: [
          {
            facts: [
              ["US federal limits", "The CFTC sets speculative position limits on 25 physical commodity futures contracts, covering agricultural, energy and metals markets, and on economically equivalent contracts."],
              ["Exchange limits", "CME Group exchanges set their own position limits or accountability levels for each contract, including financial futures not covered by federal limits."],
              ["Aggregation", "Positions held by accounts under common control or ownership are added together when limits are tested."],
              ["Indian schemes", "SEBI sets limits on derivatives positions held by mutual fund schemes, both for each scheme and for the fund house as a whole."],
              ["US fund rules", "SEC Rule 18f-4 limits the derivatives risk the US funds may take."],
            ],
          },
        ],
      },
      {
        title: "How we comply",
        blocks: [
          {
            list: [
              "Every futures order is checked against current positions and the applicable limits before it is sent.",
              "Positions are reconciled each day with the futures commission merchant.",
              "Our positions are far below federal and exchange limits, because we use futures only for hedging.",
            ],
          },
        ],
      },
    ],
    related: ["/markets", "/education/futures-fundamentals"],
  },

  "/reference/registrar-advisories": {
    heading: "Registrar's Advisories",
    lead: "Advisories from C&S Shareholder Services, the registrar and transfer agent for Chetty & Son, Inc. and our funds.",
    sections: [
      {
        title: "Advisories",
        blocks: [
          {
            table: {
              head: ["Date", "Advisory"],
              rows: [
                ["October 15, 2026", "Calls offering to recover lost or unclaimed investments for a fee are not from us. We never charge to return money owed to you."],
                ["July 1, 2026", "Investors in Indian schemes should check that their KYC, mobile number, email and nominee details are current."],
                ["March 2, 2026", "Unclaimed redemption and distribution amounts can be claimed at any time. Write to the registrar with your folio or account number."],
              ],
            },
          },
        ],
      },
      { title: "Contact the registrar", blocks: ["Write to [registrar@chettyandson.example](mailto:registrar@chettyandson.example)."] },
    ],
    related: ["/investors/stock", "/reference/notices"],
  },
};
