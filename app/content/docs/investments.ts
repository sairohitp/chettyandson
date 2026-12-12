import type { Doc } from "../doc";

export const investmentDocs: Record<string, Doc> = {
  "/equity-investments": {
    heading: "Equity Investments and Other Asset Classes",
    lead: "The holding company and our funds invest mainly in the shares of listed companies. We use other asset classes for specific purposes, described below. Each fund's own limits are set out in its offering documents.",
    sections: [
      {
        title: "What we invest in",
        blocks: [
          {
            table: {
              head: ["Asset class", "How we use it"],
              rows: [
                ["Listed equities", "The core of every equity fund and of the holding company's portfolio. Bought for the long term."],
                ["Government bonds", "Liquidity and capital preservation. US Treasury bills and notes for the US funds; Indian government securities for the Indian schemes."],
                ["Corporate bonds", "Highly rated issuers only, mainly in the C&S Capital Preservation Fund."],
                ["Futures and options", "Hedging currency, interest-rate and equity-market risk. Not used to add leverage."],
                ["Private companies", "Whole or majority ownership of operating businesses by the holding company, and early-stage stakes through [Chetty & Son Ventures](/ventures)."],
                ["Cash", "Held so that we can buy when prices fall and are never forced to sell."],
              ],
            },
          },
        ],
      },
      {
        title: "What we do not invest in",
        blocks: [
          {
            list: [
              "Cryptocurrencies and other digital assets. Our reasons are set out in [Cryptocurrencies](/insights/digital-assets).",
              "Securities we cannot value with reasonable confidence.",
              "Companies whose main business is tobacco or weapons.",
            ],
          },
        ],
      },
      {
        title: "Concentration",
        blocks: [
          "Our portfolios are concentrated. The ten largest holdings of an equity fund typically make up more than half of its assets. This means a fund's results can differ widely from its benchmark, in both directions.",
        ],
      },
    ],
    related: ["/funds", "/philosophy", "/companies"],
  },

  "/family-trust": {
    lead: "We help families set up trusts, settle estates and plan how wealth and businesses pass from one generation to the next. We act as trustee or executor where a family asks us to.",
    sections: [
      {
        title: "Services",
        blocks: [
          {
            points: [
              { title: "Trust creation", text: "Working with the family's lawyers to set the purpose, beneficiaries and powers of a trust, then administering it." },
              { title: "Estate settlement", text: "Collecting assets, paying debts and taxes, and distributing what remains according to the will." },
              { title: "Succession planning", text: "Planning how ownership and control of a family business will change hands, and preparing the next generation for it." },
              { title: "Trustee and executor services", text: "Acting as an independent or co-trustee, or as executor, with full accounts for beneficiaries." },
            ],
          },
        ],
      },
      {
        title: "How we work",
        blocks: [
          "We are not a law firm and do not give legal or tax advice. Trust deeds and wills are drafted by the family's own lawyers; we explain the practical and investment consequences of each choice.",
          "Fees are agreed in writing before any work starts. Trustee fees are a fixed annual amount or a stated percentage of trust assets, and appear on every statement.",
        ],
      },
      {
        title: "Confidentiality",
        blocks: [
          "Information about a family's affairs is shared only with the staff working on the matter, and only disclosed outside the firm with the family's consent or where the law requires it.",
          "To arrange a first conversation, write to [legacy@chettyandson.example](mailto:legacy@chettyandson.example).",
        ],
      },
    ],
    related: ["/private-banking", "/concierge"],
  },

  "/ventures": {
    heading: "Chetty & Son Ventures",
    lead: "Chetty & Son Ventures invests the holding company's own capital in early-stage companies that build hard engineering products: industrial equipment, energy systems, logistics and materials. These are fields our operating companies know well.",
    sections: [
      {
        title: "What we invest in",
        blocks: [
          {
            list: [
              "Seed and Series A rounds, usually as one of several investors.",
              "First investments between $250,000 and $2 million, with reserves to invest again in later rounds.",
              "Companies whose product could be bought or used by one of our operating companies, though we never require them to sell to us.",
            ],
          },
        ],
      },
      {
        title: "What founders can expect",
        blocks: [
          {
            points: [
              { title: "A decision within six weeks", text: "From the first meeting to a yes or no. If the answer is no, we say why." },
              { title: "Introductions", text: "To engineers and managers in our operating companies, who can test a product in real conditions." },
              { title: "Patient capital", text: "The money is the holding company's own, so there is no fund life forcing an early sale." },
              { title: "No control", text: "We do not ask for board control or for rights that block future fundraising." },
            ],
          },
        ],
      },
      {
        title: "Portfolio",
        blocks: ["We publish the names of portfolio companies only with their agreement, and list them in our annual report."],
      },
      {
        title: "Contact",
        blocks: ["Founders can send a short description of the company and the round to [ventures@chettyandson.example](mailto:ventures@chettyandson.example). Every message is read by a partner."],
      },
    ],
    related: ["/companies", "/equity-investments"],
  },

  "/private-banking": {
    lead: "Private banking services are offered to existing clients of our trust and asset management businesses. Deposits and lending are provided through regulated partner banks; we coordinate them so that a client has one relationship and one statement.",
    sections: [
      {
        title: "Services",
        blocks: [
          {
            points: [
              { title: "Deposits", text: "Current and term deposits held with our partner banks, in US dollars, pounds sterling, euros and Indian rupees." },
              { title: "Lending", text: "Loans secured against investment portfolios, and mortgages arranged through partner banks. Lending is always optional and never a condition of other services." },
              { title: "Payments", text: "Domestic and international payments, standing instructions and foreign exchange at rates shown before you confirm." },
              { title: "Reporting", text: "One monthly statement covering deposits, loans and investments, with every fee listed." },
            ],
          },
        ],
      },
      {
        title: "What we do not promise",
        blocks: [
          {
            list: [
              "Investment returns. Investments can fall as well as rise, and past performance does not predict future results.",
              "Rewards or rebates from third-party brands.",
              "That a payment can always be recalled once it has been sent.",
            ],
          },
        ],
      },
      {
        title: "Security",
        blocks: [
          "Payment instructions above a set amount are confirmed by a call back to a number already on file. We will never ask you for a password or one-time code by phone, email or message. If someone does, read [Our Name and Reputation](/insights/our-name).",
        ],
      },
      {
        title: "Becoming a client",
        blocks: ["Private banking is available only to existing clients. Ask your relationship manager, or write to [privateclients@chettyandson.example](mailto:privateclients@chettyandson.example)."],
      },
    ],
    related: ["/family-trust", "/concierge"],
  },

  "/investors": {
    lead: "Chetty & Son, Inc. has two classes of common stock, listed on the New York Stock Exchange as CSON.A and CSON.B. This section has our reports, the Chairman's letters, our SEC filings and services for shareholders.",
    sections: [
      {
        title: "For shareholders",
        blocks: [{ pages: ["/investors/reports", "/investors/letters", "/investors/sec-filings", "/investors/annual-meeting", "/investors/stock", "/investors/nav-dividends", "/investors/subscribe"] }],
      },
      {
        title: "Questions shareholders often ask",
        blocks: [
          {
            facts: [
              ["When are results published?", "Quarterly results in early February, May, August and November. The annual report and Chairman's letter are published at the end of February."],
              ["Does the company pay a dividend?", "No. Earnings are retained and reinvested. The board reviews this policy each year."],
              ["How do I change my address or registered details?", "Contact the registrar, C&S Shareholder Services, at [registrar@chettyandson.example](mailto:registrar@chettyandson.example)."],
              ["How can I get a printed report?", "Use the [contact form](/contact) and choose Investor relations."],
            ],
          },
        ],
      },
      {
        title: "Investor relations contact",
        blocks: ["Write to [ir@chettyandson.example](mailto:ir@chettyandson.example). We answer shareholders' questions within five business days."],
      },
    ],
  },

  "/investors/reports": {
    lead: "Our annual report contains the audited financial statements of Chetty & Son, Inc., reports from each operating company, and the Chairman's letter. Interim reports cover each of the first three quarters.",
    sections: [
      {
        title: "Annual reports",
        blocks: [
          {
            table: {
              head: ["Report", "Published"],
              rows: [
                ["Annual Report 2025", "February 27, 2026"],
                ["Annual Report 2024", "February 28, 2025"],
                ["Annual Report 2023", "February 29, 2024"],
                ["Annual Report 2022", "February 28, 2023"],
                ["Annual Report 2021", "February 25, 2022"],
              ],
            },
          },
        ],
      },
      {
        title: "Interim reports",
        blocks: [
          {
            table: {
              head: ["Report", "Published"],
              rows: [
                ["Third Quarter 2026", "November 6, 2026"],
                ["Second Quarter 2026", "August 7, 2026"],
                ["First Quarter 2026", "May 8, 2026"],
              ],
            },
          },
        ],
      },
      {
        title: "Getting a copy",
        blocks: [
          "Reports are sent by email or post on request. Use the [contact form](/contact) and choose Investor relations, or write to [ir@chettyandson.example](mailto:ir@chettyandson.example).",
          "The fourth-quarter and full-year 2026 results will be published with the 2026 annual report in February 2027.",
        ],
      },
    ],
    related: ["/investors/letters", "/investors/sec-filings"],
  },

  "/investors/sec-filings": {
    lead: "Chetty & Son, Inc. files periodic reports with the US Securities and Exchange Commission. The table lists the most recent filings.",
    sections: [
      {
        title: "Recent filings",
        blocks: [
          {
            table: {
              head: ["Form", "Description", "Period", "Filed"],
              rows: [
                ["10-Q", "Quarterly report", "Quarter ended September 30, 2026", "November 6, 2026"],
                ["10-Q", "Quarterly report", "Quarter ended June 30, 2026", "August 7, 2026"],
                ["8-K", "Results of the 2026 Annual Meeting", "", "May 14, 2026"],
                ["10-Q", "Quarterly report", "Quarter ended March 31, 2026", "May 8, 2026"],
                ["DEF 14A", "Proxy statement for the 2026 Annual Meeting", "", "March 27, 2026"],
                ["10-K", "Annual report", "Year ended December 31, 2025", "February 27, 2026"],
              ],
            },
          },
        ],
      },
      {
        title: "About these forms",
        blocks: [
          {
            facts: [
              ["10-K", "The annual report, with audited financial statements and a description of the business and its risks."],
              ["10-Q", "Quarterly report with unaudited financial statements, for each of the first three quarters."],
              ["8-K", "A current report of a significant event, such as the results of a shareholder vote."],
              ["DEF 14A", "The definitive proxy statement, which describes the matters shareholders will vote on at the annual meeting."],
            ],
          },
          { note: "Chetty & Son is a fictional company, so these filings do not appear on the SEC's EDGAR system. The SEC's full-text search for real companies is at [sec.gov](https://www.sec.gov/edgar/search/)." },
        ],
      },
    ],
    related: ["/investors/reports", "/reference/filings"],
  },

  "/investors/annual-meeting": {
    heading: "2027 Annual Meeting of Shareholders",
    lead: "The 2027 Annual Meeting of Shareholders is planned for Thursday, May 13, 2027, at 10:00 Eastern Time. It will be held online, and shareholders of record can vote and ask questions during the meeting.",
    sections: [
      {
        title: "Key dates",
        blocks: [
          {
            facts: [
              ["Proxy statement published", "Late March 2027"],
              ["Record date", "Set by the board and announced with the proxy statement"],
              ["Meeting", "Thursday, May 13, 2027, 10:00 Eastern Time, online"],
              ["Results", "Filed on Form 8-K within four business days of the meeting"],
            ],
          },
        ],
      },
      {
        title: "How to take part",
        blocks: [
          {
            steps: [
              "Check that you held shares on the record date. If you hold through a broker, the broker will send you voting instructions.",
              "Read the proxy statement, which lists the matters to be voted on and the board's recommendations.",
              "Vote before the meeting by the methods in your proxy materials, or during the online meeting using the control number in those materials.",
              "Send questions in advance to [ir@chettyandson.example](mailto:ir@chettyandson.example), or ask them during the meeting.",
            ],
          },
        ],
      },
      {
        title: "The 2026 meeting",
        blocks: ["The 2026 meeting was held on May 14, 2026. All directors were re-elected and the appointment of the auditor was ratified. The results were filed on Form 8-K; see [SEC Filings](/investors/sec-filings)."],
      },
    ],
    related: ["/investors/stock", "/people"],
  },

  "/investors/stock": {
    heading: "Common Stock Information",
    lead: "Chetty & Son, Inc. has two classes of common stock. Both are listed on the New York Stock Exchange.",
    sections: [
      {
        title: "Share classes",
        blocks: [
          {
            table: {
              head: ["", "Class A", "Class B"],
              rows: [
                ["Ticker", "CSON.A", "CSON.B"],
                ["Exchange", "New York Stock Exchange", "New York Stock Exchange"],
                ["Votes per share", "10", "1"],
                ["Economic rights", "Equal per share", "Equal per share"],
                ["Conversion", "Convertible into Class B at any time, one for one", "Not convertible"],
              ],
            },
          },
          "Most Class A shares are held by members of the Chetty family, who together control a majority of the votes. The risks this creates for other shareholders are described in the annual report.",
        ],
      },
      {
        title: "Dividends",
        blocks: ["The company does not pay a dividend. The board believes retained earnings can be reinvested at better returns than shareholders could earn elsewhere, and reviews this every year."],
      },
      {
        title: "Registrar and transfer agent",
        blocks: [
          {
            facts: [
              ["Name", "C&S Shareholder Services"],
              ["Email", "[registrar@chettyandson.example](mailto:registrar@chettyandson.example)"],
              ["Services", "Changes of address, lost certificates, transfers and estate matters for registered shareholders"],
            ],
          },
          { note: "Shareholders who hold through a broker should contact the broker. Share prices are not shown on this site, because Chetty & Son is a fictional company and its shares do not trade." },
        ],
      },
    ],
    related: ["/investors/annual-meeting", "/reference/registrar-advisories"],
  },
};
