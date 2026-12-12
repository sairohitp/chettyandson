import type { Doc } from "../doc";

const interest = (topic: string) => `[Register your interest](/investors/subscribe?topic=${topic}) and we will write to you when the next intake opens.`;

export const educationDocs: Record<string, Doc> = {
  "/education": {
    lead: "Our research and investment staff teach the ideas they use every day: how to read accounts, value a business, and manage risk. The material is free and written for people without a finance background.",
    sections: [
      { title: "Learn", blocks: [{ pages: ["/education/courses", "/education/events", "/education/academic", "/education/futures-fundamentals"] }] },
      { title: "Practice", blocks: [{ pages: ["/education/simulator", "/education/tools", "/education/challenge"] }] },
      { title: "Follow the markets", blocks: [{ pages: ["/insights/market-commentary", "/education/alerts", "/education/videos", "/education/podcasts"] }] },
    ],
  },

  "/education/courses": {
    heading: "Courses & Lessons",
    lead: "Five self-paced courses, each made up of short written lessons and a worked exercise. They are free and take two to four hours each.",
    sections: [
      {
        title: "Courses",
        blocks: [
          {
            table: {
              head: ["Course", "Lessons", "What you will be able to do"],
              numeric: [1],
              rows: [
                ["Reading a balance sheet", "6", "Read a company's balance sheet and explain what it owns, what it owes and how it is financed."],
                ["Valuing a business", "8", "Estimate a range of values for a simple business from its cash flows, and explain the assumptions."],
                ["Bonds and interest rates", "6", "Explain yield, duration and credit risk, and why bond prices fall when rates rise."],
                ["Futures and hedging", "5", "Explain how futures margin works and when a hedge reduces risk. Builds on [Futures Fundamentals](/education/futures-fundamentals)."],
                ["Risk and position sizing", "5", "Size a position so that being wrong does not end your investing."],
              ],
            },
          },
        ],
      },
      { title: "Enrolment", blocks: ["Courses run in intakes four times a year. " + interest("courses")] },
    ],
    related: ["/education/academic", "/education/tools"],
  },

  "/education/events": {
    heading: "Events & Webinars",
    lead: "Our staff give regular online talks. Each is followed by questions from the audience.",
    sections: [
      {
        title: "Regular series",
        blocks: [
          {
            table: {
              head: ["Series", "When", "Format"],
              rows: [
                ["Quarterly fund review", "Within six weeks of each quarter end", "Portfolio managers explain their results and answer questions. 45 minutes, online."],
                ["Annual meeting questions", "May, after the Annual Meeting", "The Chairman and CEO answer written questions from shareholders. 60 minutes, online."],
                ["Investing basics for schools", "During the school year", "Staff visit secondary schools near our offices. In person."],
              ],
            },
          },
        ],
      },
      { title: "Invitations", blocks: [interest("events")] },
    ],
    related: ["/education/videos", "/education/podcasts"],
  },

  "/education/academic": {
    heading: "Academic Resources",
    lead: "A short reading list of works our analysts are asked to read in their first year. All are widely available in libraries.",
    sections: [
      {
        title: "Reading list",
        blocks: [
          {
            table: {
              head: ["Work", "Published", "Why we recommend it"],
              rows: [
                ["Benjamin Graham and David Dodd, Security Analysis", "1934", "The foundation of valuing securities from a company's accounts."],
                ["Benjamin Graham, The Intelligent Investor", "1949", "The distinction between investment and speculation, and the idea of a margin of safety."],
                ["Fischer Black and Myron Scholes, 'The Pricing of Options and Corporate Liabilities', Journal of Political Economy", "1973", "The basis of modern option pricing, and a clear example of how a model's assumptions limit its use."],
                ["Eugene Fama and Kenneth French, 'Common Risk Factors in the Returns on Stocks and Bonds', Journal of Financial Economics", "1993", "Evidence on which characteristics of stocks have explained differences in returns."],
              ],
            },
          },
        ],
      },
      { title: "Working papers", blocks: ["Our own research notes are published under [Insights](/insights). Longer working papers are available to academics on request from [media@chettyandson.example](mailto:media@chettyandson.example)."] },
    ],
    related: ["/education/courses", "/insights"],
  },

  "/education/futures-fundamentals": {
    heading: "Futures Fundamentals",
    lead: "A futures contract is an agreement to buy or sell a set quantity of something at a set price on a future date. This page explains how futures work and how we use them to reduce risk.",
    sections: [
      {
        title: "The contract",
        blocks: [
          "Every contract on an exchange is standardised: the exchange sets the quantity, the quality of the underlying asset, the delivery months and the minimum price change. Only the price is agreed between buyer and seller. Standardisation is what allows thousands of participants to trade the same contract.",
          "Most futures are closed out before expiry by taking an equal and opposite position. Some are settled by delivery of the asset; others, such as equity index futures, are settled in cash.",
        ],
      },
      {
        title: "Margin and daily settlement",
        blocks: [
          {
            list: [
              "Initial margin is a deposit both buyer and seller place with their broker when opening a position. It is a performance bond, not a down payment.",
              "Each day the position is marked to market: gains are paid into the account and losses are taken out.",
              "If the account falls below the maintenance margin, the broker issues a margin call, and the trader must add funds or the position may be closed.",
            ],
          },
        ],
      },
      {
        title: "The clearing house",
        blocks: ["Once a trade is matched, the exchange's clearing house becomes the buyer to every seller and the seller to every buyer. Each side then depends on the clearing house rather than on the other trader, which is why margin rules are strict."],
      },
      {
        title: "A hedging example",
        blocks: [
          "Suppose a fund holds $10 million of US shares and expects $10 million of redemptions next week. Selling shares in a hurry could be costly, so the fund sells equity index futures with a similar value today. If the market falls before the shares are sold, the gain on the futures offsets much of the loss on the shares.",
          { note: "This example is illustrative. A hedge is rarely exact: the shares a fund holds do not move exactly with the index, and the difference, called basis risk, remains." },
        ],
      },
    ],
    related: ["/markets/cme", "/reference/position-limits", "/education/courses"],
  },

  "/education/simulator": {
    heading: "Trading Simulator",
    lead: "The simulator is a paper-trading exercise used in our courses. Each participant manages a notional portfolio for eight weeks, using delayed prices, and writes a short note to explain each trade.",
    sections: [
      {
        title: "What it teaches",
        blocks: [
          {
            list: [
              "Writing down why you are buying before you buy.",
              "Sizing positions so that no single mistake dominates the result.",
              "Reviewing decisions against the reasons you gave, not only against the price.",
            ],
          },
        ],
      },
      { title: "Taking part", blocks: ["The simulator runs alongside each course intake. " + interest("simulator")] },
    ],
    related: ["/education/courses", "/education/challenge"],
  },

  "/education/tools": {
    heading: "Analytic & Trading Tools",
    lead: "Calculators we use in teaching. They run in your browser and send nothing to us.",
    sections: [
      {
        title: "Growth calculator",
        blocks: ["See how a starting amount and regular monthly additions could grow at a constant annual return.", { widget: "growth-calculator" }],
      },
      {
        title: "More resources",
        blocks: ["Public tools for checking advisers and reading company filings are listed in [Tools & Resources](/reference/tools)."],
      },
    ],
    related: ["/education/courses", "/reference/fees"],
  },

  "/education/challenge": {
    heading: "Trading Challenge",
    lead: "The Chetty & Son Investment Challenge is an annual competition for university students. Teams of three research one listed company and present an investment case to a panel of our portfolio managers.",
    sections: [
      {
        title: "How it works",
        blocks: [
          {
            steps: [
              "Teams register in the autumn term and are given a list of eligible companies.",
              "Each team submits a written case of no more than ten pages, with a valuation.",
              "Shortlisted teams present to a panel in New York, London or Mumbai, or online.",
              "The panel judges the quality of the reasoning, not whether the price later rises.",
            ],
          },
        ],
      },
      { title: "Prizes", blocks: ["Members of the winning teams are offered interviews for our summer analyst programme. See [Careers](/careers)."] },
      { title: "Registration", blocks: [interest("challenge")] },
    ],
    related: ["/careers", "/education/simulator"],
  },

  "/education/alerts": {
    heading: "Price Action Alerts",
    lead: "Short email notes from our research team when a market we cover moves sharply, explaining what happened and whether it changes our view.",
    sections: [
      {
        title: "What the alerts cover",
        blocks: [
          {
            list: [
              "Major equity indices in the six markets where we have offices.",
              "Government bond yields in the United States, United Kingdom and India.",
              "The currencies of those markets against the US dollar.",
            ],
          },
          "Alerts explain; they never recommend buying or selling.",
        ],
      },
      { title: "Signing up", blocks: ["Choose Price action alerts in the [Subscription Center](/investors/subscribe?topic=alerts)."] },
    ],
    related: ["/insights/market-commentary", "/investors/subscribe"],
  },

  "/education/videos": {
    heading: "Video Archive",
    lead: "Recordings of our quarterly fund reviews and annual meeting question sessions are kept for three years.",
    sections: [
      {
        title: "Recordings",
        blocks: [
          {
            table: {
              head: ["Recording", "Length"],
              rows: [
                ["Quarterly fund review, third quarter 2026", "45 minutes"],
                ["Quarterly fund review, second quarter 2026", "44 minutes"],
                ["Annual meeting questions, 2026", "58 minutes"],
                ["Quarterly fund review, first quarter 2026", "47 minutes"],
              ],
            },
          },
          { note: "Recordings are sent on request. Write to [media@chettyandson.example](mailto:media@chettyandson.example) and name the recording." },
        ],
      },
    ],
    related: ["/education/events", "/education/podcasts"],
  },

  "/education/podcasts": {
    heading: "Podcasts",
    lead: "The Long View is a monthly conversation with one of our analysts or portfolio managers about a single company, industry or idea.",
    sections: [
      {
        title: "Recent episodes",
        blocks: [
          {
            table: {
              head: ["Episode", "Topic"],
              rows: [
                ["November 2026", "Why container rail is gaining share from road freight in India"],
                ["October 2026", "What an insurer's combined ratio tells you, and what it hides"],
                ["September 2026", "How we decide when to sell"],
              ],
            },
          },
          { note: "Episodes are sent to subscribers by email. Choose Podcasts in the [Subscription Center](/investors/subscribe?topic=podcasts)." },
        ],
      },
    ],
    related: ["/education/videos", "/insights"],
  },
};
