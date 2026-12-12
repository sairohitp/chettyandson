import type { Doc } from "../doc";
import { offices, people, venues } from "../organisation";

export const companyDocs: Record<string, Doc> = {
  "/about": {
    lead: "Chetty & Son is a holding company and fund manager. It owns four operating businesses outright or in majority, manages six mutual funds, and invests its own capital for the long term. The Chetty family founded it in 1970 and still runs it.",
    sections: [
      {
        title: "How the firm began",
        blocks: [
          "A. Chetty started the firm in 1970 to manage the savings of a small group of families. The first investments were minority stakes in listed Indian manufacturers, bought below what their assets were worth and held for many years.",
          "In 1978 the firm bought its first whole business, Durable Goods Corp., a maker of construction equipment in Pune. The insurer Apex General followed in 1985. Owning companies outright, rather than trading their shares, has been the centre of the firm ever since.",
          "The firm opened in New York in 1984 to invest in American companies, launched the Value Fund there the following year, and later moved its corporate office to the city. The holding company, Chetty & Son, Inc., has two classes of listed shares.",
        ],
      },
      {
        title: "How the firm is organised",
        blocks: [
          {
            points: [
              { title: "Operating companies", text: "Four businesses in insurance, rail logistics, equipment and power, each with its own management. See [Operating Companies](/companies)." },
              { title: "Asset management", text: "Chetty & Son Asset Management, LLC manages three US funds; C&S Mutual Fund (India) manages three Indian schemes. See [Mutual Funds](/funds)." },
              { title: "Corporate office", text: "A small team in New York that allocates capital, oversees the subsidiaries and reports to shareholders. See [Our People](/people)." },
              { title: "Client services", text: "Trust, estate and private banking services for existing clients. See [Family Trust & Estate](/family-trust)." },
            ],
          },
        ],
      },
      {
        title: "What we try to do",
        blocks: [
          {
            list: [
              "Buy good businesses at sensible prices and keep them.",
              "Leave day-to-day decisions with the people who run each business.",
              "Keep enough cash and borrow little, so that we are never forced to sell.",
              "Report to shareholders plainly, including our mistakes.",
            ],
          },
        ],
      },
    ],
    related: ["/philosophy", "/people", "/investors/letters"],
  },

  "/people": {
    lead: "The corporate office is deliberately small. These officers report to the board of directors; the chief executives of the operating companies report to the CEO.",
    sections: [
      {
        title: "Officers",
        blocks: [{ points: people.map((p) => ({ title: `${p.name}, ${p.role}`, text: p.bio })) }],
      },
      {
        title: "Board of directors",
        blocks: [
          "The board has nine directors, five of whom are independent of the company and the Chetty family. Its audit, compensation and nominating committees are made up only of independent directors. Biographies of every director are in the proxy statement, which is published before each annual meeting.",
          "Shareholders can write to the board through the Corporate Secretary at [corporatesecretary@chettyandson.example](mailto:corporatesecretary@chettyandson.example).",
        ],
      },
    ],
    related: ["/investors/annual-meeting", "/about"],
  },

  "/philosophy": {
    lead: "We invest as owners. We decide what a business is worth, pay less than that, and hold it for as long as it stays good. The same principles apply to the companies we own outright and to the shares our funds buy.",
    sections: [
      {
        title: "Investment principles",
        blocks: [
          {
            points: [
              { title: "Understand the business", text: "We invest only where we can explain how a company makes money and what could stop it." },
              { title: "Value before price", text: "We estimate what a business is worth from the cash it can produce, then compare that with the price. Market prices tell us what is on offer, not what it is worth." },
              { title: "Margin of safety", text: "We buy only when the price is well below our estimate of value, because our estimates will sometimes be wrong." },
              { title: "Long holding periods", text: "We expect to own most investments for many years. Low turnover keeps costs and taxes down." },
              { title: "Management that owns the outcome", text: "We prefer managers with their own money in the business and a record of allocating capital well." },
              { title: "Little debt", text: "We avoid companies that depend on borrowing, and we borrow little ourselves." },
            ],
          },
        ],
      },
      {
        title: "How a decision is made",
        blocks: [
          {
            steps: [
              "An analyst writes a thesis: what the business is, what it is worth, and what would prove the thesis wrong.",
              "The thesis is challenged by a colleague who is asked to argue the other side.",
              "The portfolio manager decides, and records the price paid and the reasons.",
              "Every holding is reviewed at least once a year against the original thesis. If the reasons no longer hold, we sell.",
            ],
          },
        ],
      },
      {
        title: "What we avoid",
        blocks: [
          {
            list: [
              "Forecasting short-term market moves.",
              "Leverage used to increase returns.",
              "Businesses whose results depend mainly on a commodity price or a single customer.",
              "Products we cannot explain to our own shareholders.",
            ],
          },
        ],
      },
    ],
    related: ["/research", "/funds", "/investors/letters"],
  },

  "/research": {
    lead: "Our research team covers listed companies, bond issuers and the economies in which our businesses operate. Analysts work from New York, London, Dubai, Mumbai, Singapore and Sydney.",
    sections: [
      {
        title: "How the team works",
        blocks: [
          {
            points: [
              { title: "Written theses", text: "Every recommendation is written down with a valuation and the evidence that would change our view." },
              { title: "Tracked forecasts", text: "We record each forecast and compare it with what happened, so that we learn which judgements we make well." },
              { title: "Field work", text: "Analysts visit plants, depots and customers. For our own subsidiaries they also read the operating data directly." },
              { title: "Quantitative screens", text: "Simple screens on valuation, balance-sheet strength and return on capital suggest where to look. They do not decide what we buy." },
            ],
          },
        ],
      },
      {
        title: "Coverage",
        blocks: [
          {
            table: {
              head: ["Desk", "Based in", "Covers"],
              rows: [
                ["North America", "New York", "US and Canadian companies; Latin America"],
                ["Europe", "London", "European companies and sovereign debt"],
                ["Gulf", "Dubai", "Companies listed in the Gulf states"],
                ["India", "Mumbai", "Indian companies and government securities; the operating subsidiaries"],
                ["South-East Asia", "Singapore", "Singapore and neighbouring markets"],
                ["Australia", "Sydney", "Australian and New Zealand companies"],
              ],
            },
          },
        ],
      },
      {
        title: "What we publish",
        blocks: ["Selected notes from the research team appear under [Insights](/insights). Longer pieces are collected in our [publications](/publications)."],
      },
    ],
    related: ["/insights", "/philosophy"],
  },

  "/technology": {
    lead: "We build the systems we depend on most: the record of what we own, the checks that run before every trade, and the reports that show our risks. Everything else we buy from established vendors.",
    sections: [
      {
        title: "What we build",
        blocks: [
          {
            points: [
              { title: "Portfolio record", text: "One record of every position across the funds and the holding company, reconciled each day with custodians." },
              { title: "Pre-trade checks", text: "Orders are checked against each fund's investment limits, the restricted list and exchange position limits before they reach a broker." },
              { title: "Risk reports", text: "Daily reports of exposure by company, sector, country and currency, with the effect of large market moves." },
              { title: "Audit trail", text: "Each order keeps a record of who proposed, approved and executed it, and why." },
            ],
          },
        ],
      },
      {
        title: "How we build it",
        blocks: [
          {
            list: [
              "Small, well-tested systems that each do one job.",
              "Changes are reviewed by a second engineer and released during quiet hours.",
              "Client data is encrypted in storage and in transit, and access is limited to the staff who need it.",
              "We keep the ability to operate by hand if a system fails.",
            ],
          },
        ],
      },
      {
        title: "This website",
        blocks: [
          "The full version of this site is rendered on the server with React Router and runs on Cloudflare Workers. Form submissions are stored in a Cloudflare D1 database, and market quotes are fetched from Twelve Data and cached for up to 15 minutes. It sets no cookies and runs no analytics.",
          "A static copy, pre-rendered from the same code at build time, is published on GitHub Pages. It has every page and a search that runs in the browser, but no working forms and no live quotes, because there is no server behind it. To report a problem, see [Report a Security Concern](/security).",
        ],
      },
    ],
    related: ["/markets", "/legal/privacy"],
  },

  "/citizenship": {
    lead: "We think a firm should be judged partly by what it does for the places where it works. Our programmes are small and practical, and we report on them every year.",
    sections: [
      {
        title: "Debt counselling programme",
        blocks: [
          "Since 2009 our staff have volunteered as debt counsellors for households in Mumbai and New York. Counsellors help families list what they owe, contact lenders and agree repayment plans they can keep. The service is free and confidential.",
          "The programme gives advice only. It does not lend money, pay debts or refer clients to any Chetty & Son product.",
          "To ask for an appointment, write to [counselling@chettyandson.example](mailto:counselling@chettyandson.example).",
        ],
      },
      {
        title: "Community work",
        blocks: [
          {
            list: [
              "Each employee has three paid volunteering days a year.",
              "The firm matches employees' gifts to registered charities, up to a limit set each year.",
              "Our offices host financial literacy sessions for secondary schools. See [Education](/education).",
            ],
          },
        ],
      },
      {
        title: "Environment",
        blocks: [
          "We measure the energy use, travel and waste of our six offices and publish the figures in our annual report. The operating companies report their own emissions, which are much larger than the corporate office's, and set their own reduction plans. We do not describe the firm as carbon neutral.",
          "How we assess environmental risks in our investments is explained in [ESG & Sustainable Investing](/insights/esg).",
        ],
      },
      {
        title: "Reports and policies",
        blocks: [
          "The annual report includes a section on citizenship. Our [Modern Slavery Act statement](/legal/modern-slavery) describes how we check our suppliers. Copies of the report are available from [Investor Relations](/investors/reports).",
        ],
      },
    ],
  },

  "/concierge": {
    lead: "Concierge services help private clients with the administration that comes with managing wealth across several countries. They are available only to existing clients of our private banking and trust services.",
    sections: [
      {
        title: "What we help with",
        blocks: [
          {
            points: [
              { title: "Travel", text: "Booking travel through approved agencies, and arranging documents and visas for client families." },
              { title: "Household administration", text: "Paying recurring bills, managing property services and keeping records for accountants." },
              { title: "Document custody", text: "Safe keeping of original wills, deeds and certificates, with a register of what we hold." },
              { title: "Coordination", text: "Bringing together a client's lawyers, accountants and advisers on a single matter." },
            ],
          },
        ],
      },
      {
        title: "How it works",
        blocks: [
          "Each client family has one named coordinator in their nearest office. Requests are recorded and confirmed in writing, and anything involving a payment needs the client's written instruction.",
          "We charge a fixed annual fee for concierge services, agreed in advance. Costs paid to third parties are passed on at cost and shown on the monthly statement.",
        ],
      },
      {
        title: "Contact",
        blocks: ["Existing clients should contact their coordinator, or write to [privateclients@chettyandson.example](mailto:privateclients@chettyandson.example)."],
      },
    ],
    related: ["/private-banking", "/family-trust"],
  },

  "/media": {
    lead: "Announcements from Chetty & Son, and how to reach our media team.",
    sections: [
      {
        title: "Press releases",
        blocks: [
          {
            table: {
              head: ["Date", "Announcement"],
              rows: [
                ["November 6, 2026", "Chetty & Son reports third-quarter 2026 results"],
                ["August 7, 2026", "Chetty & Son reports second-quarter 2026 results"],
                ["June 2, 2026", "C&S Stable Growth Fund changes its benchmark to the CRISIL Hybrid 50+50 - Moderate Index"],
                ["May 14, 2026", "Results of the 2026 Annual Meeting of Shareholders"],
                ["February 27, 2026", "Chetty & Son publishes its 2025 annual report and Chairman's letter"],
              ],
            },
          },
          { note: "Full releases are available from the media team on request." },
        ],
      },
      {
        title: "Media enquiries",
        blocks: [
          "Journalists can write to [media@chettyandson.example](mailto:media@chettyandson.example). We reply within one business day. Please say which publication you write for and your deadline.",
          "We do not comment on market rumours or on individual clients.",
        ],
      },
      {
        title: "Resources",
        blocks: [{ pages: ["/about", "/people", "/investors/letters", "/insights/our-name"] }],
      },
    ],
  },

  "/careers": {
    lead: "We hire a few people each year, and we hope they stay for a long time. Most join as analysts, engineers or operations staff.",
    sections: [
      {
        title: "What we look for",
        blocks: [
          {
            points: [
              { title: "Clear writing", text: "Every decision here starts as a written note. We ask candidates to write one." },
              { title: "Honesty about mistakes", text: "We would rather hear about an error early than find it later." },
              { title: "Patience", text: "Our investments take years to work. So does building expertise." },
              { title: "Care for clients' money", text: "We manage savings that families depend on, and we act like it." },
            ],
          },
        ],
      },
      {
        title: "Current openings",
        blocks: [
          {
            table: {
              head: ["Role", "Office", "Team"],
              rows: [
                ["Equity Research Analyst, Industrials", "New York", "Research"],
                ["Fixed Income Analyst", "Mumbai", "C&S Mutual Fund (India)"],
                ["Software Engineer, Portfolio Systems", "London", "Technology"],
                ["Fund Operations Associate", "Mumbai", "Operations"],
                ["Summer Analyst, 2027", "New York, London or Mumbai", "Research"],
              ],
            },
          },
        ],
      },
      {
        title: "How to apply",
        blocks: [
          {
            steps: [
              "Email your CV and a one-page note on a company you know well to [careers@chettyandson.example](mailto:careers@chettyandson.example). Name the role in the subject line.",
              "If your application fits, you will have a call with the hiring manager within three weeks.",
              "Final interviews are in person and include a written exercise.",
            ],
          },
          { note: "We never ask candidates for payment or bank details, and we do not recruit through messaging apps. See [Our Name and Reputation](/insights/our-name)." },
        ],
      },
    ],
  },

  "/offices": {
    lead: "We have six offices. New York is the headquarters. Each office is open from 09:00 to 18:00 local time, Monday to Friday.",
    sections: [
      {
        title: "Offices",
        blocks: [
          {
            table: {
              head: ["City", "Address", "Role", "Email"],
              rows: offices.map((o) => [`${o.city}, ${o.country}${o.headquarters ? " (headquarters)" : ""}`, o.address, o.role, `[${o.box}](mailto:${o.box})`]),
            },
          },
          { note: "Visits are by appointment. The current local time and opening status of each office are shown on the [home page](/)." },
        ],
      },
      {
        title: "Regions",
        blocks: [{ pages: ["/regions/latin-america", "/regions/emea", "/regions/asia-pacific"] }],
      },
    ],
  },

  "/exchange-access": {
    lead: "Our funds and the holding company trade on the exchanges below. We reach every exchange through registered brokers and, for futures, a futures commission merchant. We are not a member of any exchange and have no partnership with one.",
    sections: [
      {
        title: "Where we trade",
        blocks: [{ table: { head: ["Exchange", "Country", "What we trade there"], rows: venues.map((v) => [v.name, v.country, v.trades]) } }],
      },
      {
        title: "How we choose brokers",
        blocks: [
          "Brokers are approved by our best execution committee, which reviews the prices and costs they achieve each quarter. No broker is paid with fund assets for research. See [Market Conduct](/markets).",
        ],
      },
    ],
    related: ["/markets", "/reference/holidays"],
  },

  "/regions/latin-america": {
    lead: "We have no office in Latin America. Our New York team covers the region and invests mainly in Brazilian companies listed on B3, through the Global Endeavor Fund.",
    sections: [
      {
        title: "Coverage",
        blocks: [
          "Analysts in New York follow a short list of companies in Brazil and Mexico with strong balance sheets and a long record of profits. They visit each company at least once a year.",
          "Positions in the region are small. Currency risk is high and we do not hedge it in the Global Endeavor Fund, as the fund's documents explain.",
        ],
      },
      { title: "Contact", blocks: ["Write to [newyork@chettyandson.example](mailto:newyork@chettyandson.example)."] },
    ],
    related: ["/offices", "/funds/global-fund"],
  },

  "/regions/emea": {
    lead: "Our London and Dubai offices cover Europe, the Middle East and Africa.",
    sections: [
      {
        title: "London",
        blocks: ["The London office, on London Bridge Street in Southwark, houses our European research desk and the trading desk for European hours. Write to [london@chettyandson.example](mailto:london@chettyandson.example)."],
      },
      {
        title: "Dubai",
        blocks: ["The Dubai office, in Downtown Dubai, covers companies listed in the Gulf states and serves private clients in the region. Write to [dubai@chettyandson.example](mailto:dubai@chettyandson.example)."],
      },
      { title: "Africa", blocks: ["We have no office in Africa and currently hold no African investments."] },
    ],
    related: ["/offices", "/legal/modern-slavery"],
  },

  "/regions/asia-pacific": {
    lead: "Our Mumbai, Singapore and Sydney offices cover Asia and the Pacific. Mumbai is our largest office outside New York.",
    sections: [
      {
        title: "Mumbai",
        blocks: ["The Mumbai office, in Bandra Kurla Complex, is home to C&S Mutual Fund (India) and to the team that oversees the four operating companies. Write to [mumbai@chettyandson.example](mailto:mumbai@chettyandson.example)."],
      },
      {
        title: "Singapore",
        blocks: ["The Singapore office, on Marina Boulevard, covers South-East Asian companies. Write to [singapore@chettyandson.example](mailto:singapore@chettyandson.example)."],
      },
      {
        title: "Sydney",
        blocks: ["The Sydney office, in Barangaroo, covers Australian and New Zealand companies. Write to [sydney@chettyandson.example](mailto:sydney@chettyandson.example)."],
      },
    ],
    related: ["/offices", "/companies", "/funds"],
  },
};
