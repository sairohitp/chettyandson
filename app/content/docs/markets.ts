import type { Doc } from "../doc";

const access =
  "We trade these contracts through a futures commission merchant. Chetty & Son is not a member of CME Group or of any of its exchanges, and the contracts are cleared by CME Clearing.";

export const marketDocs: Record<string, Doc> = {
  "/markets": {
    heading: "Market Conduct",
    lead: "These are the rules our investment staff follow whenever they trade for the funds or the holding company. They apply in every office and on every exchange.",
    sections: [
      {
        title: "Our principles",
        blocks: [
          {
            points: [
              { title: "Best execution", text: "We seek the best overall result for each order, considering price, cost, speed and the likelihood of completion. A committee reviews broker results every quarter." },
              { title: "Fair allocation", text: "When an order is placed for several funds, the shares are allocated pro rata at the average price, by a rule set before the order is sent." },
              { title: "No use of inside information", text: "Staff who receive material non-public information must report it at once. The company is then placed on a restricted list until the information is public." },
              { title: "Personal trading", text: "Staff must pre-clear personal trades, hold investments for at least 30 days, and may not trade a security a fund is buying or selling." },
              { title: "Surveillance", text: "Compliance reviews orders and trades each day for patterns that could indicate market abuse." },
              { title: "Position limits", text: "Derivatives positions are checked against exchange and regulatory limits before each trade. See [Position Limits](/reference/position-limits)." },
            ],
          },
        ],
      },
      {
        title: "Records",
        blocks: ["We keep a record of every order, its approvals and its execution for at least the period each regulator requires. Records are available to our auditors and regulators on request."],
      },
      {
        title: "Exchanges we trade",
        blocks: [
          "We hedge with futures listed on the four exchanges of CME Group. Each page below gives a short history of the exchange and the contracts we use.",
          { pages: ["/markets/cme", "/markets/cbot", "/markets/nymex", "/markets/comex"] },
        ],
      },
    ],
    related: ["/exchange-access", "/reference/policies"],
  },

  "/markets/cme": {
    heading: "CME: Chicago Mercantile Exchange",
    lead: "The Chicago Mercantile Exchange began in 1898 as the Chicago Butter and Egg Board and took its present name in 1919. It is now part of CME Group, which also owns CBOT, NYMEX and COMEX.",
    sections: [
      {
        title: "History",
        blocks: [
          {
            table: {
              head: ["Year", "Event"],
              rows: [
                ["1898", "The Chicago Butter and Egg Board is founded."],
                ["1919", "It is renamed the Chicago Mercantile Exchange."],
                ["1972", "The International Monetary Market opens, listing the first financial futures: contracts on foreign currencies."],
                ["1992", "The Globex electronic trading platform begins operating."],
                ["1997", "E-mini S&P 500 futures are launched."],
                ["2007", "CME merges with the Chicago Board of Trade to form CME Group."],
                ["2008", "CME Group acquires NYMEX, which already owned COMEX."],
                ["2023", "Eurodollar futures are converted to SOFR futures as US dollar LIBOR ends."],
              ],
            },
          },
        ],
      },
      {
        title: "Contracts we use",
        blocks: [
          {
            facts: [
              ["E-mini S&P 500 futures", "To adjust the equity exposure of the US funds quickly, for example when large cash flows arrive."],
              ["Three-month SOFR futures", "To hedge short-term US interest-rate risk."],
              ["Currency futures", "To hedge the euro, sterling and yen exposure of the Global Endeavor Fund's share classes where hedging is permitted."],
            ],
          },
          access,
        ],
      },
    ],
    related: ["/markets/cbot", "/education/futures-fundamentals", "/reference/position-limits"],
  },

  "/markets/cbot": {
    heading: "CBOT: Chicago Board of Trade",
    lead: "The Chicago Board of Trade was founded in 1848 and is the oldest futures exchange in the United States. It joined CME Group in 2007.",
    sections: [
      {
        title: "History",
        blocks: [
          {
            table: {
              head: ["Year", "Event"],
              rows: [
                ["1848", "The Chicago Board of Trade is founded by grain merchants."],
                ["1865", "The exchange formalises grain trading with standardised agreements known as futures contracts."],
                ["1977", "US Treasury bond futures are launched."],
                ["2007", "CBOT merges with the Chicago Mercantile Exchange to form CME Group."],
              ],
            },
          },
        ],
      },
      {
        title: "Contracts we use",
        blocks: [
          {
            facts: [
              ["Treasury note and bond futures", "To adjust the interest-rate sensitivity of the bond holdings in our US funds."],
              ["Grain futures", "We do not trade grain futures. We follow their prices because they affect costs at several companies we own."],
            ],
          },
          access,
        ],
      },
    ],
    related: ["/markets/cme", "/insights/product-analysis"],
  },

  "/markets/nymex": {
    heading: "NYMEX: New York Mercantile Exchange",
    lead: "The New York Mercantile Exchange began in 1872 as the Butter and Cheese Exchange of New York. It is now the main US exchange for energy futures and has been part of CME Group since 2008.",
    sections: [
      {
        title: "History",
        blocks: [
          {
            table: {
              head: ["Year", "Event"],
              rows: [
                ["1872", "The Butter and Cheese Exchange of New York is founded."],
                ["1882", "It is renamed the New York Mercantile Exchange."],
                ["1978", "Heating oil futures are launched."],
                ["1983", "Light sweet crude oil (WTI) futures are launched."],
                ["1990", "Henry Hub natural gas futures are launched."],
                ["1994", "NYMEX merges with COMEX."],
                ["2008", "NYMEX is acquired by CME Group."],
              ],
            },
          },
        ],
      },
      {
        title: "Contracts we use",
        blocks: [
          {
            facts: [
              ["Henry Hub natural gas futures", "Meridian Power & Gas buys gas for its power plants in India at prices partly linked to international benchmarks. We follow these prices closely but do not currently hedge with them."],
              ["WTI crude oil futures", "Not traded. We follow them as an indicator of fuel costs at Frontier Rail and Durable Goods Corp."],
            ],
          },
          access,
        ],
      },
    ],
    related: ["/companies", "/markets/comex"],
  },

  "/markets/comex": {
    heading: "COMEX: Commodity Exchange",
    lead: "COMEX was formed in New York in 1933 by the merger of four smaller exchanges. It is the main US market for gold, silver and copper futures, and has been a division of NYMEX since 1994.",
    sections: [
      {
        title: "History",
        blocks: [
          {
            table: {
              head: ["Year", "Event"],
              rows: [
                ["1933", "COMEX is formed by the merger of the National Metal Exchange, the Rubber Exchange of New York, the National Raw Silk Exchange and the New York Hide Exchange."],
                ["1974", "Gold futures begin trading on December 31, the day private ownership of gold became legal again in the United States."],
                ["1994", "COMEX merges with NYMEX and becomes its metals division."],
                ["2008", "COMEX becomes part of CME Group with NYMEX."],
              ],
            },
          },
        ],
      },
      {
        title: "Contracts we use",
        blocks: [
          {
            facts: [
              ["Copper futures", "Durable Goods Corp. uses copper in its machines. The company manages its own purchasing; the corporate office monitors the price."],
              ["Gold futures", "Not traded. Our funds do not hold gold."],
            ],
          },
          access,
        ],
      },
    ],
    related: ["/markets/nymex", "/companies/durable-goods"],
  },

  "/insights/calendar": {
    heading: "Economic Release Calendar",
    lead: "These are the regular economic releases our research team follows. Dates change from year to year, so each entry links to the official calendar of the agency that publishes it.",
    sections: [
      {
        title: "Central bank decisions",
        blocks: [
          {
            table: {
              head: ["Decision", "Frequency", "Official calendar"],
              rows: [
                ["US Federal Reserve, FOMC", "Eight scheduled meetings a year", "[federalreserve.gov](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm)"],
                ["European Central Bank", "Monetary policy meetings about every six weeks", "[ecb.europa.eu](https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html)"],
                ["Bank of England, MPC", "Eight scheduled decisions a year", "[bankofengland.co.uk](https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates)"],
                ["Reserve Bank of India, MPC", "At least four meetings a year, usually six", "[rbi.org.in](https://www.rbi.org.in/)"],
                ["Reserve Bank of Australia", "Eight Monetary Policy Board meetings a year", "[rba.gov.au](https://www.rba.gov.au/schedules-events/)"],
                ["Monetary Authority of Singapore", "Quarterly monetary policy statements", "[mas.gov.sg](https://www.mas.gov.sg/monetary-policy)"],
              ],
            },
          },
        ],
      },
      {
        title: "Data releases",
        blocks: [
          {
            table: {
              head: ["Release", "Publisher", "Frequency", "Official calendar"],
              rows: [
                ["US Consumer Price Index", "Bureau of Labor Statistics", "Monthly", "[bls.gov](https://www.bls.gov/schedule/news_release/cpi.htm)"],
                ["US Employment Situation", "Bureau of Labor Statistics", "Monthly", "[bls.gov](https://www.bls.gov/schedule/news_release/empsit.htm)"],
                ["US Gross Domestic Product", "Bureau of Economic Analysis", "Quarterly, with two revisions", "[bea.gov](https://www.bea.gov/news/schedule)"],
                ["UK Consumer Price Inflation", "Office for National Statistics", "Monthly", "[ons.gov.uk](https://www.ons.gov.uk/releasecalendar)"],
                ["India Consumer Price Index", "Ministry of Statistics and Programme Implementation", "Monthly", "[mospi.gov.in](https://www.mospi.gov.in/release-calendar)"],
              ],
            },
          },
          { note: "We do not reproduce forecasts or results here. Official figures are published by each agency on its own site." },
        ],
      },
    ],
    related: ["/insights/economic-research", "/reference/holidays"],
  },

  "/insights/our-name": {
    heading: "Our Name and Reputation",
    lead: "Our name is the only thing we sell that cannot be replaced. This page explains what we expect of ourselves, and how you can check that a message claiming to be from Chetty & Son is genuine.",
    sections: [
      {
        title: "What the name stands for",
        blocks: [
          "Clients trust us with savings they cannot afford to lose. We test every decision by asking whether we could explain it, in full, to the clients whose money is involved. If we could not, we do not take it.",
          "The name also belongs to the businesses we own. Their managers are expected to keep the same standard with customers, suppliers and employees.",
        ],
      },
      {
        title: "How to check a message is from us",
        blocks: [
          {
            list: [
              "We only send email from addresses ending in @chettyandson.example.",
              "We never ask for passwords, one-time codes or card details by phone, email or message.",
              "We never ask you to move money to a new account because our bank details have changed. Our bank details do not change by email.",
              "We do not offer guaranteed returns, and we do not recruit or sell through messaging apps or social media.",
              "Our staff will not be offended if you end a call and ring back on a number you already hold.",
            ],
          },
        ],
      },
      {
        title: "If you are unsure",
        blocks: [
          "Do not reply, click links or open attachments. Forward the message to [compliance@chettyandson.example](mailto:compliance@chettyandson.example) and we will tell you whether it is genuine.",
          "In the United States you can also check an adviser or broker on [Investor.gov](https://www.investor.gov/). In India you can check a registered intermediary on the [SEBI website](https://www.sebi.gov.in/intermediaries.html).",
        ],
      },
    ],
    related: ["/reference/guidance", "/security"],
  },

  "/publications": {
    heading: "Publications",
    lead: "Our research and investment staff write for three house publications. They are free, and copies can be requested from the media team.",
    sections: [
      {
        title: "The Quarterly Review",
        blocks: ["A short review of each fund's results and holdings, published within six weeks of the end of each quarter. It explains what we bought and sold and why."],
      },
      {
        title: "The Global Ledger",
        blocks: ["A monthly letter from the research team on one economic or industry question, written for readers without a finance background."],
      },
      {
        title: "The Chetty Compendium",
        blocks: ["A collection of the Chairman's letters to shareholders, reissued every ten years. The current edition covers 1975 to 2024."],
      },
      {
        title: "Requesting copies",
        blocks: ["Write to [media@chettyandson.example](mailto:media@chettyandson.example), or choose the publications you want in the [Subscription Center](/investors/subscribe)."],
      },
    ],
    related: ["/insights", "/investors/letters"],
  },
};
