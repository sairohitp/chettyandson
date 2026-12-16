import type { Block, Doc } from "../doc";
import { email, FIRM } from "../firm";

const updated: Block = { note: "Last updated December 12, 2026." };
const firmName = FIRM.legalName ?? "Chetty & Son";
const privacyBox = email("privacy");
const complaintsBox = email("grievance");

const RISK = "Investments in the securities market are subject to market risks. Read all the related documents carefully before investing.";
const NO_GUARANTEE =
  "Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.";

const companyFacts: [string, string][] = [
  ...(FIRM.legalName ? [["Legal name", FIRM.legalName] as [string, string]] : []),
  ...(FIRM.cin ? [["Corporate Identity Number", FIRM.cin] as [string, string]] : []),
  ...(FIRM.registeredOffice ? [["Registered office", FIRM.registeredOffice] as [string, string]] : []),
  ...(FIRM.complianceOfficer
    ? [["Compliance officer", `${FIRM.complianceOfficer.name}, [${FIRM.complianceOfficer.email}](mailto:${FIRM.complianceOfficer.email})`] as [string, string]]
    : []),
];

const officers: string[] = [
  ...(FIRM.grievanceOfficer
    ? [`If you are not satisfied with the reply, write to our grievance officer, ${FIRM.grievanceOfficer.name}, at [${FIRM.grievanceOfficer.email}](mailto:${FIRM.grievanceOfficer.email}).`]
    : []),
  ...(FIRM.complianceOfficer
    ? [`If the matter is still not resolved, write to our compliance officer, ${FIRM.complianceOfficer.name}, at [${FIRM.complianceOfficer.email}](mailto:${FIRM.complianceOfficer.email}).`]
    : []),
];

export const legalDocs: Record<string, Doc> = {
  "/legal/regulatory-disclosures": {
    lead: FIRM.registrations.length
      ? "We carry on regulated business only through entities authorised for it. Each entity, its regulator, the activity it is registered for and its registration number are listed below."
      : "We carry on regulated business only through entities authorised for it by the Securities and Exchange Board of India, the Reserve Bank of India and the regulators of each market where we operate.",
    sections: [
      ...(FIRM.registrations.length
        ? [
            {
              title: "Registrations",
              blocks: [
                {
                  table: {
                    head: ["Entity", "Regulator", "Activity", "Registration number"],
                    rows: FIRM.registrations.map((r) => [r.entity, r.regulator, r.category, r.number]),
                  },
                },
                "You can confirm any SEBI registration on the [SEBI website](https://www.sebi.gov.in), under Intermediaries.",
              ] as Block[],
            },
          ]
        : []),
      ...(companyFacts.length ? [{ title: "Company details", blocks: [{ facts: companyFacts }] as Block[] }] : []),
      {
        title: "Statements required of intermediaries",
        blocks: [RISK, NO_GUARANTEE, "Complaints are handled as described in [Grievance Redressal](/legal/grievance-redressal)."],
      },
    ],
    related: ["/legal/grievance-redressal", "/legal/disclaimer", "/about/governance"],
  },

  "/legal/grievance-redressal": {
    lead: "If something has gone wrong, tell us first so that we can put it right. If we do not, you can take the complaint to SEBI.",
    sections: [
      {
        title: "Raise it with us",
        blocks: [
          {
            steps: [
              complaintsBox
                ? `Write to [${complaintsBox}](mailto:${complaintsBox}), or use the [contact form](/contact) and choose Complaints. Include your name, your client or account number if you have one, and what happened.`
                : "Use the [contact form](/contact) and choose Complaints. Include your name, your client or account number if you have one, and what happened.",
              ...officers,
            ],
          },
          "We acknowledge every complaint, investigate it with people who were not involved, and reply in writing with our decision and the reasons for it.",
        ],
      },
      {
        title: "Escalate to SEBI",
        blocks: [
          "If you are not satisfied with our response, or we do not respond within the time SEBI allows, you can lodge a complaint on [SCORES](https://scores.sebi.gov.in), SEBI's complaints platform.",
          "You can also seek conciliation and arbitration through the [Online Dispute Resolution portal](https://smartodr.in) run by the market infrastructure institutions. Once a dispute is taken to online dispute resolution, a SCORES complaint on the same matter is closed.",
        ],
      },
    ],
    related: ["/legal/regulatory-disclosures", "/contact", "/security"],
  },

  "/legal/disclaimer": {
    lead: "The information on this website is general information about Chetty & Son and its services. Please read these limits before relying on it.",
    sections: [
      {
        title: "Not an offer or advice",
        blocks: [
          "Nothing on this website is an offer, solicitation or recommendation to buy or sell any security, product or service, or advice about whether an investment suits you. Products and services are offered only through the relevant regulated entity, under its own documentation, and only where the law allows.",
          "Articles in [Insights](/insights) are explainers and opinion. They are not research reports. Research is distributed to clients under the rules that apply to research analysts.",
        ],
      },
      {
        title: "Risk",
        blocks: [RISK, "Past performance is not a guide to future returns. The value of investments, and the income from them, can fall as well as rise."],
      },
      {
        title: "Accuracy and availability",
        blocks: [
          "We take care to keep this website accurate, but we do not guarantee that it is complete or up to date, and we may change it without notice. Market data is supplied by a third party and may be delayed or interrupted; see [Market Data Terms](/legal/market-data).",
          "Some services described here are available only to certain clients or in certain jurisdictions. This website is not directed at any person in a jurisdiction where its content would be unlawful.",
          updated,
        ],
      },
    ],
    related: ["/legal/terms", "/legal/regulatory-disclosures", "/legal/market-data"],
  },

  "/legal/privacy": {
    lead: "This policy explains what this website collects, why, how long it is kept and the rights you have under the Digital Personal Data Protection Act, 2023. The site has no accounts, sets no cookies and runs no analytics or advertising scripts.",
    sections: [
      {
        title: "Who is responsible",
        blocks: [
          FIRM.registeredOffice
            ? `${firmName}, ${FIRM.registeredOffice}, decides how personal data collected through this website is used.`
            : `${firmName} decides how personal data collected through this website is used.`,
        ],
      },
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
                ["[Email Updates](/subscribe)", "Your email address and the topics you choose."],
              ],
            },
          },
          "Each submission is stored with the time it was received. We do not store your IP address with it. Personal data that clients give us when they open an account or use a service is covered by the privacy notice for that service.",
        ],
      },
      {
        title: "How it is used",
        blocks: ["Only to reply to you, to send the updates you asked for and to improve the website. It is not sold, not shared for marketing and not combined with other data."],
      },
      {
        title: "Where it is kept and for how long",
        blocks: [
          "Submissions are stored in a database operated for us by Cloudflare. An automated job deletes form submissions more than 12 months old every day. Subscriptions are kept until you change them in [Email Updates](/subscribe).",
          "Cloudflare, which hosts the website, processes technical data such as IP addresses to deliver and protect it, as described in [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/). If you are reading a static copy of this website hosted on GitHub Pages, its forms are switched off and it stores nothing you type; GitHub processes technical data as described in the [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).",
          "Market quotes are fetched by our server, so your browser never contacts the data provider. The typeface is served from this website, not from a third-party font service.",
        ],
      },
      {
        title: "Your rights",
        blocks: [
          "You can ask for a summary of the personal data we hold about you, ask us to correct, complete or erase it, withdraw consent, nominate someone to exercise your rights if you cannot, and complain to us about how we have handled it. If we do not resolve your complaint, you can approach the Data Protection Board of India.",
          privacyBox
            ? `Write to [${privacyBox}](mailto:${privacyBox}) from the email address you used with us.`
            : "Use the [contact form](/contact), choose Complaints, and write from the email address you used with us.",
          updated,
        ],
      },
    ],
    related: ["/legal/cookies", "/legal/terms"],
  },

  "/legal/terms": {
    lead: "These terms apply when you use this website. By using it you agree to them.",
    sections: [
      {
        title: "Using the website",
        blocks: [
          {
            list: [
              "You may read, print and share pages for personal, non-commercial use.",
              "You may not send unlawful, abusive or misleading content through its forms.",
              "You may not attempt to disrupt the website or gain access to systems or data you are not authorised to use. To report a vulnerability, see [Report a Security Concern](/security).",
            ],
          },
        ],
      },
      {
        title: "Intellectual property",
        blocks: [`The text, design, names and logos on this website belong to ${firmName}. Market data belongs to its provider and is subject to the [Market Data Terms](/legal/market-data).`],
      },
      {
        title: "No warranty and limitation of liability",
        blocks: [
          "The website is provided as it is, without any warranty that it will be accurate, complete or available. Read the [Disclaimer](/legal/disclaimer) before relying on anything here.",
          `To the extent the law allows, ${firmName} is not liable for any loss arising from the use of this website.`,
        ],
      },
      {
        title: "Governing law",
        blocks: ["These terms are governed by the laws of India, and the courts at Mumbai have jurisdiction over any dispute about them.", updated],
      },
    ],
    related: ["/legal/disclaimer", "/legal/privacy"],
  },

  "/legal/cookies": {
    lead: "This website does not set any cookies, and it does not use local storage or tracking pixels.",
    sections: [
      {
        title: "Cookies set by our host",
        blocks: ["Cloudflare, which hosts the website, may set strictly necessary cookies on some requests to detect and block malicious traffic. They are not used for advertising or analytics, and are described in [Cloudflare's cookie policy](https://www.cloudflare.com/cookie-policy/)."],
      },
      {
        title: "Your choices",
        blocks: ["Because the website sets no cookies of its own, there is nothing to accept or decline. You can block cookies in your browser and the website will still work.", updated],
      },
    ],
    related: ["/legal/privacy"],
  },

  "/legal/market-data": {
    lead: "These terms apply to the market quotes shown on this website.",
    sections: [
      {
        title: "Source",
        blocks: [
          "Quotes come from [Yahoo Finance](https://legal.yahoo.com/us/en/yahoo/terms/otos/index.html) and are subject to its terms. They are refreshed every 15 to 30 minutes during the trading week and may also carry the exchange's own delay. Each change is measured from the previous session's close.",
          "Where no free feed exists for the instrument shown in a city's snapshot, the closest listed alternative stands in for it and the tile names it: an exchange-traded fund tracking government bonds in London, Singapore, Mumbai and Sydney, copper in Singapore, and BHP Group in Sydney.",
        ],
      },
      {
        title: "Permitted use",
        blocks: ["Quotes are shown for information only. They are not an offer to trade, and you may not copy or redistribute them. Clients who need live data use [C&S Terminal](/platforms/terminal) or [C&S Markets](/platforms/markets-portal).", updated],
      },
    ],
    related: ["/legal/disclaimer", "/trading-hours"],
  },
};
