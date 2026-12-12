import type { Doc } from "../doc";

const updated = "Last updated December 12, 2026.";

export const legalDocs: Record<string, Doc> = {
  "/legal/disclaimer": {
    lead: "Chetty & Son is a fictional company. This website is a design and engineering demonstration.",
    sections: [
      {
        title: "No offer or advice",
        blocks: [
          "Nothing on this site is an offer to sell, or a solicitation to buy, any security, fund or financial service. Nothing here is investment, legal or tax advice.",
          "The companies, funds, people, figures, filings and documents described on this site are illustrative. Any resemblance to a real organisation or person is unintended.",
        ],
      },
      {
        title: "Market data",
        blocks: ["Market quotes on the home page are real prices supplied by Twelve Data. They may be delayed and are shown for information only. See [Data Terms of Use](/legal/data-terms)."],
      },
      {
        title: "Performance",
        blocks: ["Past performance does not predict future results. Investments can fall as well as rise."],
      },
      { title: "Updates", blocks: [updated] },
    ],
  },

  "/legal/privacy": {
    heading: "Privacy Policy",
    lead: "This policy explains exactly what this website collects, why, and how long it is kept. The site has no accounts, sets no cookies and runs no analytics or advertising scripts.",
    sections: [
      {
        title: "What we collect",
        blocks: [
          {
            table: {
              head: ["Where", "What is stored"],
              rows: [
                ["[Contact form](/contact)", "Your name, email address, the topic you choose and your message."],
                ["[Feedback form](/feedback)", "Your message, and your email address if you give it."],
                ["[Security report form](/security)", "Your report, and your email address if you give it."],
                ["[Subscription Center](/investors/subscribe)", "Your email address and the topics you choose."],
              ],
            },
          },
          "Each submission is stored with the time it was received. We do not store your IP address with it.",
        ],
      },
      {
        title: "How it is used",
        blocks: ["Form submissions are used only to reply to you and to improve the site. They are not sold, shared for marketing, or combined with other data. This demonstration site does not send email."],
      },
      {
        title: "Where it is kept and for how long",
        blocks: [
          "Submissions are stored in a Cloudflare D1 database. An automated job runs each day and deletes form submissions more than 12 months old. Subscriptions are kept until you remove them in the Subscription Center.",
          "Cloudflare, which hosts the site, processes technical data such as IP addresses to deliver and protect it, and keeps short-lived request logs. Its handling of that data is described in [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).",
          "A static copy of this site is also published on GitHub Pages. That copy has no working forms, so it stores nothing you type. GitHub, which hosts it, processes technical data such as IP addresses as described in the [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).",
        ],
      },
      {
        title: "Market data and fonts",
        blocks: ["Market quotes are fetched by our server, so your browser never contacts the data provider. The typeface is served from this site, not from a third-party font service."],
      },
      {
        title: "Your rights",
        blocks: ["You can ask us to show, correct or delete anything you have submitted. Write to [privacy@chettyandson.example](mailto:privacy@chettyandson.example) from the address you used.", updated],
      },
    ],
    related: ["/legal/cookies", "/legal/terms"],
  },

  "/legal/terms": {
    heading: "Terms of Use",
    lead: "By using this website you agree to these terms.",
    sections: [
      {
        title: "Use of the site",
        blocks: [
          {
            list: [
              "You may read, print and share pages for personal, non-commercial use.",
              "You may not use the site to send unlawful, abusive or misleading content through its forms.",
              "You may not attempt to disrupt the site or gain access to systems or data you are not authorised to use. To report a vulnerability, see [Report a Security Concern](/security).",
            ],
          },
        ],
      },
      {
        title: "Intellectual property",
        blocks: ["The text, design and code of this site belong to their authors and are licensed as stated in the project's repository. Market data belongs to its provider and is subject to the [Data Terms of Use](/legal/data-terms)."],
      },
      {
        title: "No warranty",
        blocks: ["The site is provided as it is, without any warranty that it will be accurate, complete or available. Read the [Disclaimer](/legal/disclaimer) before relying on anything here."],
      },
      {
        title: "Limitation of liability",
        blocks: ["To the extent the law allows, the authors of this site are not liable for any loss arising from its use.", updated],
      },
    ],
  },

  "/legal/cookies": {
    heading: "Cookie Notice",
    lead: "This website does not set any cookies, and it does not use local storage or tracking pixels.",
    sections: [
      {
        title: "Cookies set by our host",
        blocks: ["Cloudflare, which hosts the site, may set strictly necessary cookies on some requests to detect and block malicious traffic. These cookies are not used for advertising or analytics. They are described in [Cloudflare's cookie policy](https://www.cloudflare.com/cookie-policy/)."],
      },
      {
        title: "Your choices",
        blocks: ["Because the site sets no cookies of its own, there is nothing to accept or decline. You can block cookies in your browser settings and the site will still work.", updated],
      },
    ],
    related: ["/legal/privacy"],
  },

  "/legal/data-terms": {
    heading: "Data Terms of Use",
    lead: "These terms apply to the market quotes shown on this site.",
    sections: [
      {
        title: "Source",
        blocks: [
          "Quotes are supplied by [Twelve Data](https://twelvedata.com/terms) and are subject to its terms. Our server fetches them and keeps a copy for up to 15 minutes, so a quote may be up to 15 minutes older than the provider's own delay.",
          "For markets where the provider does not offer an index on our plan, we show a US-listed exchange-traded fund that tracks that market, together with the local currency against the US dollar. The name shown for each instrument comes from the provider.",
        ],
      },
      {
        title: "Permitted use",
        blocks: ["Quotes are shown for information only. They are not an offer to trade, and you may not copy or redistribute them."],
      },
      {
        title: "No warranty",
        blocks: ["Quotes may be delayed, incomplete or wrong, and the service may be unavailable. When fresh quotes cannot be fetched, the site says so and shows the time of the last good copy, or shows no quotes at all. It never shows estimated prices.", updated],
      },
    ],
    related: ["/legal/disclaimer"],
  },

  "/legal/modern-slavery": {
    heading: "Modern Slavery Act Statement",
    lead: "This statement is made under section 54 of the UK Modern Slavery Act 2015 for the financial year ended December 31, 2025. It describes the steps Chetty & Son has taken to ensure that slavery and human trafficking are not taking place in its business or supply chains.",
    sections: [
      {
        title: "Our business and supply chains",
        blocks: ["Our corporate office and asset management businesses buy mainly professional services, technology and office services. Our operating companies in India have longer supply chains, including steel, components, construction and contracted labour, where the risk of forced labour is higher."],
      },
      {
        title: "Policies and due diligence",
        blocks: [
          {
            list: [
              "Our supplier code requires suppliers to pay legal wages, respect working hours, never hold workers' identity documents, and never charge recruitment fees to workers.",
              "The operating companies audit high-risk suppliers and labour contractors before appointment and at least every two years.",
              "Staff and contractors can report concerns confidentially to [ethics@chettyandson.example](mailto:ethics@chettyandson.example), without fear of retaliation.",
            ],
          },
        ],
      },
      {
        title: "Training and review",
        blocks: ["Procurement and site management staff receive annual training on the signs of forced labour. The board reviews this statement each year.", "This statement was approved by the board of directors in March 2026."],
      },
    ],
    related: ["/citizenship"],
  },

  "/settings": {
    heading: "Display Settings",
    lead: "This site does not store preferences, because it sets no cookies. These are the conventions it uses everywhere.",
    sections: [
      {
        title: "Conventions",
        blocks: [
          {
            facts: [
              ["Times", "24-hour clock, in the local time of the city named. Office and market hours are local time."],
              ["Dates", "Month, day and year, for example December 12, 2026."],
              ["US funds", "US dollars."],
              ["Indian funds and companies", "Indian rupees. Company figures are in crore (one crore is ten million rupees)."],
              ["Market quotes", "In the currency of the instrument, as supplied by the provider."],
            ],
          },
        ],
      },
      {
        title: "Accessibility",
        blocks: ["The site follows your system settings for text size and reduced motion. Every page can be used with a keyboard: press Tab to move between links and Ctrl K or Cmd K to search. Report any barrier through the [feedback form](/feedback)."],
      },
    ],
  },
};
