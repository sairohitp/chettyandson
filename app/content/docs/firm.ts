import type { Block, Doc } from "../doc";
import { email, FIRM, LOCATIONS } from "../firm";

const careersBox = email("careers");
const mediaBox = email("media");

const leadership: Block[] = FIRM.leadership.length
  ? [{ points: FIRM.leadership.map((p) => ({ title: `${p.name}, ${p.role}`, text: p.bio ?? "" })) }]
  : [];

/** About the firm. */
export const firmDocs: Record<string, Doc> = {
  "/about": {
    heading: "About Chetty & Son",
    lead: "Chetty & Son is an Indian investment bank and financial-services group, founded in 1970. From our headquarters in Mumbai, our regional hubs in Bengaluru and Delhi, and our connections to New York, London, Dubai, Singapore and Sydney, we advise, finance and invest for companies, institutions, governments and families.",
    sections: [
      {
        title: "What we do",
        blocks: [
          "Our businesses span investment banking; equity and fixed-income sales, trading and research; consumer, commercial and transaction banking; securities services; wealth and asset management; private equity, private credit and real assets; and strategy advisory. Platforms our clients use every day, from [C&S Terminal](/platforms/terminal) to [C&S Treasury](/platforms/treasury), connect them.",
          "See [What We Do](/what-we-do) for every business, and [Platforms](/platforms) for the technology behind them.",
        ],
      },
      {
        title: "Why we exist",
        blocks: [
          "India's companies are growing into global competitors, its households are moving their savings into financial markets, and its families are building wealth that has to last generations. Each of those shifts needs capital, advice and infrastructure.",
          "Our purpose is to finance that rise: to be the firm Indian enterprise turns to first at home, and the bridge it relies on to capital and markets abroad.",
        ],
      },
      {
        title: "How we work",
        blocks: [
          {
            points: [
              { title: "Clients first", text: "One coverage team holds each relationship and brings in the rest of the firm when the client needs it." },
              { title: "Our own capital alongside", text: "The firm invests in the strategies it manages, so our results and our clients' move together." },
              { title: "Long horizons", text: "Family ownership lets us judge decisions over decades rather than quarters." },
              { title: "Integrity without exception", text: "We would rather lose a mandate than win it in a way we could not explain to a regulator, a client or our own families." },
            ],
          },
        ],
      },
    ],
    related: ["/about/governance", "/about/presence", "/careers"],
  },

  "/about/governance": {
    lead: "Chetty & Son is owned and overseen by the Chetty family through its family office. A clear chain of responsibility runs from the family to every investment decision.",
    sections: [
      {
        title: "Structure",
        blocks: [
          {
            steps: [
              "The family office owns the firm, appoints its leadership and sets the long-term objectives and risk appetite.",
              "The Chief Executive Officer is accountable to the family office for the whole firm: its clients, people, risk and results.",
              "The Investment Committee sets investment policy and limits, and approves every significant commitment of capital.",
              "The Chief Investment Officer runs the portfolios within the committee's policy and reports to it on performance and risk.",
              "Analysts research opportunities, monitor every holding and bring recommendations to the Chief Investment Officer and the committee.",
            ],
          },
          "Risk, compliance and internal audit report independently of the businesses they oversee.",
        ],
      },
      ...(leadership.length ? [{ title: "Leadership", blocks: [...leadership, "Biographies are on [Our People](/about/our-people)."] }] : []),
      {
        title: "Governance documents",
        blocks: [
          "Chetty & Son is committed to the highest standards of corporate governance and ethical conduct. Our governance structure is designed to ensure accountability, transparency, and the long-term protection of stakeholder interests.",
          {
            docs: [
              { title: "Board of Directors Charter" },
              { title: "Code of Business Conduct and Ethics" },
              { title: "Audit Committee Charter" },
              { title: "Compensation Committee Charter" },
              { title: "Nominating and Governance Committee Charter" },
            ],
          },
        ],
      },
      {
        title: "Our own capital",
        blocks: [
          "The family office's own portfolio is diversified by asset class and geography: listed equities, real estate, vineyards and agricultural land, early-stage companies and quantitative strategies, in India and abroad. The same investment committee discipline applies to our own money as to our clients'.",
        ],
      },
    ],
    related: ["/about", "/wealth-management/family-office", "/legal/regulatory-disclosures"],
  },

  "/about/presence": {
    lead: "Headquartered in Mumbai, with regional hubs in Bengaluru and Delhi and connections to New York, London, Dubai, Singapore and Sydney.",
    sections: [
      {
        title: "Locations",
        blocks: [
          {
            table: {
              head: ["City", "Country", "Role", "Focus"],
              rows: LOCATIONS.map((l) => [FIRM.addresses[l.city] ? `${l.city} (${FIRM.addresses[l.city]})` : l.city, l.country, l.kind, l.role]),
            },
          },
          "To reach any location, use the [contact form](/contact) and choose the team you need.",
        ],
      },
    ],
    related: ["/contact", "/trading-hours", "/about"],
  },

  "/careers": {
    lead: "We hire people who want responsibility early, care about getting the details right and want to build something that lasts.",
    sections: [
      {
        title: "Ways to join",
        blocks: [
          {
            points: [
              { title: "Internships", text: "Summer and winter internships for students in their penultimate year, in every business." },
              { title: "Analysts", text: "Graduate programmes in investment banking, markets, research, wealth, private markets, banking, advisory and technology." },
              { title: "Associates", text: "For candidates finishing an MBA, CA, CFA or similar qualification." },
              { title: "Experienced professionals", text: "Roles for people with industry experience, in any of our locations." },
            ],
          },
        ],
      },
      {
        title: "How to apply",
        blocks: [
          careersBox
            ? `Send your CV and the role or programme you are interested in to [${careersBox}](mailto:${careersBox}), or use the [contact form](/contact) and choose Careers.`
            : "Use the [contact form](/contact), choose Careers, and tell us the role or programme you are interested in. We will reply with how to send your CV.",
          { note: "We never ask candidates for money at any stage of hiring, and we do not offer roles through messaging apps. If someone does, it is not us; please report it through [Report a Security Concern](/security)." },
        ],
      },
    ],
    related: ["/about", "/about/presence", "/security"],
  },

  "/newsroom": {
    lead: "For journalists: how to reach our media team, and the firm in brief.",
    sections: [
      {
        title: "Media enquiries",
        blocks: [
          mediaBox
            ? `Write to [${mediaBox}](mailto:${mediaBox}) with your publication, deadline and question.`
            : "Use the [contact form](/contact), choose Media, and include your publication, deadline and question.",
        ],
      },
      {
        title: "The firm in brief",
        blocks: [
          {
            facts: [
              ["Name", FIRM.legalName ?? "Chetty & Son"],
              ["Headquarters", "Mumbai, India"],
              ["Regional hubs", "Bengaluru and Delhi"],
              ["International", "New York, London, Dubai, Singapore and Sydney"],
              ["Businesses", "Investment banking, global markets, research, banking, securities services, wealth and asset management, private markets, strategy advisory"],
              ["Ownership", "Owned by the Chetty family through its family office"],
            ],
          },
        ],
      },
    ],
    related: ["/about", "/insights", "/contact"],
  },
};
