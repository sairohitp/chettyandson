import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { iconForPage } from "~/components/iconFor";
import { Icon } from "~/components/icons";
import { MarketBoard } from "~/components/MarketBoard";
import { CompendiumThumb, LedgerThumb, PublicationCard, QuarterlyThumb } from "~/components/Press";
import { ArrowLink, ArticleCard, ContentSection, FeatureCard, ListLink, PrincipleCard, TextLink } from "~/components/ui";
import { DOCS } from "~/content/docs";
import { formatDate, sortedArticles } from "~/content/insights";
import { getCity } from "~/lib/markets";
import { PAGES, pageMeta, type Page } from "~/lib/site";
import { STATIC_SITE } from "~/lib/target";
import type { IconName } from "~/components/icons";
import type { MarketResult } from "~/lib/quotes";
import { getMarket } from "~/server/market.server";
import type { Route } from "./+types/home";

export const meta = () => pageMeta(PAGES.home);

/** Each business as a wide card, with the "Title: Subtitle" headings of the original design. */
const FEATURES: { page: Page; subtitle: string }[] = [
  { page: PAGES.investmentBanking, subtitle: "Advice and Capital" },
  { page: PAGES.markets, subtitle: "Sales, Trading and Financing" },
  { page: PAGES.banking, subtitle: "For People and Businesses" },
  { page: PAGES.wealth, subtitle: "From First Portfolio to Next Generation" },
  { page: PAGES.familyOffice, subtitle: "Governance, Succession and Reporting" },
  { page: PAGES.assetManagement, subtitle: "Equity, Fixed Income and Multi-Asset" },
  { page: PAGES.privateMarkets, subtitle: "Equity, Credit and Real Assets" },
  { page: PAGES.advisory, subtitle: "Strategy and Transformation" },
];

const PLATFORMS = [PAGES.terminal, PAGES.portal, PAGES.treasury, PAGES.ledger, PAGES.assist, PAGES.equityPlans];

/** The five capabilities on the C&S Terminal page, placed around the diagram as in the original. */
const TERMINAL_NODES = [
  { x: 80, y: 40, label: "MARKET DATA" },
  { x: 420, y: 40, label: "ANALYTICS" },
  { x: 60, y: 210, label: "COMPANY DATA" },
  { x: 440, y: 210, label: "NEWS AND RESEARCH" },
  { x: 250, y: 230, label: "MESSAGING" },
];

export function loader({ request }: Route.LoaderArgs) {
  const city = getCity(new URL(request.url).searchParams.get("city"));
  // Not awaited: the page streams while quotes load. The static build has no server; its page reads quotes.json instead.
  const market: Promise<MarketResult> | null = STATIC_SITE ? null : getMarket(city.board);
  const lead = (path: string) => DOCS[path]?.lead ?? "";
  return {
    now: Date.now(),
    market,
    features: FEATURES.map((f) => ({ path: f.page.path, title: f.page.title, subtitle: f.subtitle, text: lead(f.page.path) })),
    terminal: lead(PAGES.terminal.path),
    platforms: lead(PAGES.platforms.path),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  // Read from the address bar so the choice also works on the static copy, where loader data is fixed at build time.
  // The static page was pre-rendered for the default city, so it hydrates with that city and then switches.
  const [params] = useSearchParams();
  const [hydrated, setHydrated] = useState(!STATIC_SITE);
  useEffect(() => setHydrated(true), []);
  const city = getCity(hydrated ? params.get("city") : null);
  const { features, terminal, platforms } = loaderData;

  return (
    <div className="space-y-24">
      <MarketBoard selected={city} initialNow={loaderData.now} market={loaderData.market} />

      <ContentSection title="C&S Terminal: Markets on One Screen">
        <div className="flex flex-col gap-8">
          <div className="w-full relative border border-gray-200 bg-gray-50 flex items-center justify-center" style={{ height: "225px" }}>
            <TerminalDiagram />
            <div className="absolute bottom-2 right-2 p-1 px-2 border border-gray-400 bg-white text-xs font-semibold text-gray-700">Our Terminal's North Star</div>
          </div>
          <div className="w-full">
            <p className="text-gray-800 text-lg text-left">{terminal}</p>
            <ArrowLink to={PAGES.terminal.path}>Explore C&S Terminal</ArrowLink>
          </div>
        </div>
      </ContentSection>

      <ContentSection title="C&S Platforms: Technology for Every Client">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLATFORMS.map((p) => (
            <PlatformCard key={p.path} page={p} />
          ))}
        </div>
        <p className="text-center max-w-3xl mx-auto text-lg text-gray-700 mt-8">{platforms}</p>
        <div className="text-center mt-6">
          <ArrowLink to={PAGES.platforms.path} className="inline-flex items-center">
            Explore Our Platforms
          </ArrowLink>
        </div>
      </ContentSection>

      {features.map((f) => (
        <ContentSection key={f.path} title={`${f.title}: ${f.subtitle}`}>
          <FeatureCard icon={iconForPage(f.path, f.title)} to={f.path} linkLabel={`Explore ${f.title}`}>
            {f.text}
          </FeatureCard>
        </ContentSection>
      ))}

      <ContentSection title="Insights: Notes From Across the Firm" id="insights">
        <div className="space-y-6">
          {sortedArticles()
            .slice(0, 4)
            .map((a) => (
              <ArticleCard
                key={a.id}
                to={`/insights/articles/${a.id}`}
                title={a.title}
                summary={a.summary}
                byline={
                  <>
                    {a.author}, <time dateTime={a.date}>{formatDate(a.date)}</time>
                  </>
                }
              />
            ))}
        </div>
        <div className="text-center mt-6">
          <ArrowLink to={PAGES.insights.path} className="inline-flex items-center">
            All Insights
          </ArrowLink>
        </div>
      </ContentSection>

      <ContentSection title="The C&S Press: The Tangible Asset of Knowledge">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <PublicationCard title="The Quarterly Review" subtitle="The definitive, hardbound journal for deep financial analysis." visual={<QuarterlyThumb />} />
          <PublicationCard title="The Global Ledger" subtitle="Our ambitious daily financial newspaper, printed in over 7,000 languages." visual={<LedgerThumb />} />
          <PublicationCard title="The Chetty Compendium" subtitle="The ultimate 10-volume encyclopedia covering the entire spectrum of finance." visual={<CompendiumThumb />} />
        </div>
        <p className="text-center max-w-3xl mx-auto text-lg text-gray-700 mt-8">
          In an era of fleeting digital information, we reaffirm our commitment to substance, clarity, and permanence. The C&S Press is our global print media division, dedicated to
          producing the world's most insightful, meticulously crafted financial publications.
        </p>
        <div className="text-center mt-6">
          <ArrowLink to={PAGES.press.path} className="inline-flex items-center">
            Explore The C&S Press
          </ArrowLink>
        </div>
      </ContentSection>

      <ContentSection title="Guiding Principles">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-4">
          <PrincipleCard icon="shield" title="Integrity Without Exception">
            We would rather lose a mandate than win it in a way we could not explain to a regulator, a client or our own families.
          </PrincipleCard>
          <PrincipleCard icon="trending-up" title="Long Horizons">
            Family ownership lets us judge decisions over decades rather than quarters.
          </PrincipleCard>
          <PrincipleCard icon="briefcase" title="Clients First">
            One coverage team holds each relationship and brings in the rest of the firm when the client needs it.
          </PrincipleCard>
        </div>
      </ContentSection>

      <ContentSection title="Our Social Contract: A Commitment Beyond Commerce">
        <div className="p-8 border border-gray-200 bg-gray-50/50 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="flex items-center gap-3 text-xl mb-4">
              <Icon name="life-buoy" className="w-8 h-8 text-blue-900" />
              Debt Resolution: A Helping Hand
            </h3>
            <p className="text-gray-700">
              As a cornerstone of our CSR commitment, we offer a dedicated Debt Resolution service for individuals in financial distress. This is not a business line; it is a lifeline. We
              work alongside those facing trouble, providing expert guidance and compassionate support to help them regain their financial footing.
            </p>
          </div>
          <div>
            <h3 className="text-xl mb-4">Our Pillars of Stewardship</h3>
            <div className="space-y-6">
              <StewardshipItem icon="wind" title="Sustainable Operations">
                Our minimalist values guide our operations, from our energy-efficient green offices to our focus on resource efficiency, minimizing our corporate footprint.
              </StewardshipItem>
              <StewardshipItem icon="users" title="Community Philanthropy">
                We actively partner with NGOs, sponsor community events, and empower our employees to volunteer, ensuring we contribute positively to the societies we serve.
              </StewardshipItem>
            </div>
          </div>
        </div>
        <div className="text-center mt-6">
          <ArrowLink to={PAGES.citizenship.path} className="inline-flex items-center">
            Explore Our Corporate Citizenship
          </ArrowLink>
        </div>
      </ContentSection>

      <ContentSection title="A Commitment to Stewardship">
        <div className="text-xl leading-relaxed text-gray-800 space-y-4">
          <p>
            "For over five decades, our firm has operated on a simple principle: prudent management of capital with a focus on long-term value. We are not traders; we are owners of
            businesses. When you partner with us, you become a stakeholder in a collection of carefully selected enterprises that we believe have durable competitive advantages and
            competent, honest management."
          </p>
          <div className="text-right pt-2">
            <p className="font-bold">A. Chetty, Chairman</p>
            <TextLink to={PAGES.letters.path}>
              <span className="text-base">Read our Letters to Shareholders</span>
            </TextLink>
          </div>
        </div>
      </ContentSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-gray-200">
        <ContentSection title="Regulatory & Client Information">
          <p>
            Regulated services are provided by the Chetty & Son entity registered for each activity. Registration details for each regulated entity are listed in our Regulatory
            Disclosures. Investments in securities market are subject to market risks; read all the related documents carefully before investing.
          </p>
          <p className="mt-4 pt-4 border-t border-gray-200 text-gray-600">
            This website is for information only and does not constitute an offer or solicitation to buy or sell any security or service. Please review our full legal disclaimer for more
            information.
          </p>
          <ul className="space-y-3 pt-2">
            <ListLink to={PAGES.disclaimer.path}>Read Full Disclaimer</ListLink>
            <ListLink to={PAGES.regulatory.path}>Regulatory Disclosures</ListLink>
            <ListLink to={PAGES.grievance.path}>Grievance Redressal</ListLink>
            <ListLink to={PAGES.contact.path}>Contact Our Teams</ListLink>
          </ul>
        </ContentSection>
        <ContentSection title="Official Notice">
          <p>
            If you have any questions about our services, please direct them to the relevant team through our contact page. We do not make investment recommendations through unsolicited
            correspondence.
          </p>
          <p className="mt-4 pt-4 border-t border-gray-200 text-gray-600">
            All official communications from the firm are published on this website. Please refer to the respective sections for authorised information.
          </p>
        </ContentSection>
      </div>

      <div className="border-t border-gray-200 pt-12">
        <ContentSection title="Fraudulent Claims Notice">
          <p className="font-semibold text-red-900">
            Unauthorised individuals or organisations may use the Chetty & Son name and logo to solicit money or personal information. Chetty & Son, its employees and its affiliates will never use
            social media or messaging apps to ask you to invest, to pay fees, or to share passwords, OTPs or UPI PINs.
          </p>
          <p className="mt-4">
            If you are contacted in this way by anyone claiming to represent Chetty & Son, do not respond or make any payment. Report financial fraud to the National Cyber Crime Helpline on 1930 or
            at{" "}
            <a href="https://cybercrime.gov.in" className="text-blue-900 hover:underline" rel="noopener noreferrer" target="_blank">
              cybercrime.gov.in
            </a>
            , and tell us through our <TextLink to={PAGES.contact.path}>contact page</TextLink>.
          </p>
        </ContentSection>
      </div>
    </div>
  );
}

/** The original publication card, carrying a platform: a visual, the title and one line. */
function PlatformCard({ page }: { page: Page }) {
  return (
    <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col items-center text-center h-full">
      <div className="w-full h-32 flex items-center justify-center mb-4">
        <div className="w-24 h-24 bg-white border border-gray-200 rounded-full flex items-center justify-center">
          <Icon name={iconForPage(page.path, page.title)} className="w-12 h-12 text-gray-700" />
        </div>
      </div>
      <h3 className="text-xl">{page.title}</h3>
      <p className="text-gray-600 flex-grow mt-2">{page.summary}</p>
      <ArrowLink to={page.path} className="mt-4 inline-flex items-center">
        Learn More<span className="sr-only">: {page.title}</span>
      </ArrowLink>
    </div>
  );
}

/** The original "North Star" diagram, with the terminal's real capabilities at its points. */
function TerminalDiagram() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" className="max-w-full max-h-full" role="img" aria-label="C&S Terminal brings together market data, company data, analytics, news and research, and messaging.">
      <rect width="500" height="250" fill="#f9fafb" />
      <g stroke="#e5e7eb" strokeWidth="1">
        {[50, 100, 150, 200, 250, 300, 350, 400, 450].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="250" />
        ))}
        {[50, 100, 150, 200].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="500" y2={y} />
        ))}
      </g>
      <g transform="translate(250, 125) scale(0.9)">
        <polygon points="0,-60 20,-20 60,0 20,20 0,60 -20,20 -60,0 -20,-20" fill="#1e3a8a" />
        <text x="0" y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
          C&S Terminal
        </text>
      </g>
      {TERMINAL_NODES.map((node) => {
        const angle = Math.atan2(node.y - 125, node.x - 250);
        const startX = 250 + 60 * Math.cos(angle);
        const startY = 125 + 60 * Math.sin(angle);
        return (
          <g key={node.label}>
            <line x1={startX} y1={startY} x2={node.x} y2={node.y} stroke="#a0aec0" strokeWidth="2" />
            <circle cx={node.x} cy={node.y} r="6" fill="#1e3a8a" stroke="white" strokeWidth="2" />
            <text x={node.x} y={node.y - 15} textAnchor="middle" fill="#1a1a1a" fontSize="10" fontWeight="bold">
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** The original's stewardship item: a blue icon beside a bold title and a line of text. */
function StewardshipItem({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <Icon name={icon} className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
      <div>
        <h4 className="font-bold">{title}</h4>
        <p className="text-gray-700">{children}</p>
      </div>
    </div>
  );
}
