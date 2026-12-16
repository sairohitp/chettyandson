import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { iconForPage } from "~/components/iconFor";
import { Icon } from "~/components/icons";
import { MarketBoard } from "~/components/MarketBoard";
import { CompendiumThumb, LedgerThumb, PublicationCard, QuarterlyThumb } from "~/components/Press";
import { ArrowLink, ContentSection, IconBadge, ListLink, Panel, PrincipleCard, TextLink } from "~/components/ui";
import { DOCS } from "~/content/docs";
import { formatDate, getCategory, sortedArticles } from "~/content/insights";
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

/** The businesses grouped as clients meet them: those that advise and finance, and those that invest and preserve. */
const GROUPS = [
  { title: "Advise & Finance", paths: [PAGES.investmentBanking.path, PAGES.markets.path, PAGES.banking.path, PAGES.advisory.path] },
  { title: "Invest & Preserve", paths: [PAGES.wealth.path, PAGES.familyOffice.path, PAGES.assetManagement.path, PAGES.privateMarkets.path] },
];

/** Facts the firm has confirmed: its founding year, its eight cities in six countries and the trading day it works to. */
const GLANCE: [value: string, label: string][] = [
  ["1970", "Founded, and family-owned since"],
  ["8", "Cities, from New York to Sydney"],
  ["6", "Countries with a Chetty & Son office"],
  ["23/5", "Hours a day, days a week we work"],
];

const PLATFORMS = [PAGES.terminal, PAGES.portal, PAGES.treasury, PAGES.ledger, PAGES.assist, PAGES.equityPlans];

export function loader({ request }: Route.LoaderArgs) {
  const city = getCity(new URL(request.url).searchParams.get("city"));
  // Not awaited: the page streams while quotes load. The static build has no server; its page reads quotes.json instead.
  const market: Promise<MarketResult> | null = STATIC_SITE ? null : getMarket(city.board);
  const lead = (path: string) => DOCS[path]?.lead ?? "";
  return {
    now: Date.now(),
    market,
    features: FEATURES.map((f) => ({ path: f.page.path, title: f.page.title, subtitle: f.subtitle, summary: f.page.summary })),
    terminal: lead(PAGES.terminal.path),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  // Read from the address bar so the choice also works on the static copy, where loader data is fixed at build time.
  // The static page was pre-rendered for the default city, so it hydrates with that city and then switches.
  const [params] = useSearchParams();
  const [hydrated, setHydrated] = useState(!STATIC_SITE);
  useEffect(() => setHydrated(true), []);
  const city = getCity(hydrated ? params.get("city") : null);
  const { features, terminal } = loaderData;

  return (
    <div className="space-y-14">
      <MarketBoard selected={city} initialNow={loaderData.now} market={loaderData.market} />

      <ContentSection title="Chetty & Son at a Glance">
        <dl className="cert grid grid-cols-2 md:grid-cols-4 md:divide-x divide-gray-300">
          {GLANCE.map(([value, label]) => (
            <div key={label} className="px-4 py-5 text-center">
              <dd className="font-serif text-[3rem] leading-none text-gray-900">{value}</dd>
              <dt className="mt-2 text-base text-gray-600">{label}</dt>
            </div>
          ))}
        </dl>
      </ContentSection>

      <ContentSection title="What We Do">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GROUPS.map((g) => (
            <Panel key={g.title} title={g.title}>
              <ul className="divide-y divide-gray-200">
                {features
                  .filter((f) => g.paths.includes(f.path))
                  .map((f) => (
                    <li key={f.path} className="py-3 first:pt-0 last:pb-0">
                      <Link to={f.path} prefetch="intent" className="group flex items-start gap-3">
                        <IconBadge name={iconForPage(f.path, f.title)} />
                        <span>
                          <span className="block font-serif font-bold text-[1.4rem] text-gray-900 group-hover:underline">{f.title}</span>
                          <span className="block text-xs uppercase text-gray-500 mt-0.5">{f.subtitle}</span>
                          <span className="block text-gray-700 mt-1">{f.summary}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </Panel>
          ))}
        </div>
        <div className="text-right">
          <ArrowLink to={PAGES.whatWeDo.path} className="mt-1 inline-flex items-center">
            All Businesses
          </ArrowLink>
        </div>
      </ContentSection>

      <TerminalSection summary={terminal} />

      <ContentSection title="C&S Platforms">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLATFORMS.map((p) => (
            <Link key={p.path} to={p.path} prefetch="intent" className="group cert p-4 flex flex-col gap-3 hover:bg-gray-50">
              <span className="flex items-center gap-3">
                <IconBadge name={iconForPage(p.path, p.title)} />
                <span className="font-serif text-[1.5rem] text-gray-900 group-hover:underline">{p.title}</span>
              </span>
              <span className="text-gray-700 text-base">{p.summary}</span>
            </Link>
          ))}
        </div>
        <div className="text-right">
          <ArrowLink to={PAGES.platforms.path} className="mt-1 inline-flex items-center">
            Explore Our Platforms
          </ArrowLink>
        </div>
      </ContentSection>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <ContentSection title="Insights: Notes From Across the Firm" id="insights">
            <ul className="divide-y divide-gray-200 border-b border-gray-200">
              {sortedArticles()
                .slice(0, 4)
                .map((a) => (
                  <li key={a.id} className="py-3 first:pt-0">
                    <p className="text-xs uppercase text-gray-500">
                      {getCategory(a.category)?.page.title} | <time dateTime={a.date}>{formatDate(a.date)}</time>
                    </p>
                    <h3 className="mt-1 font-serif text-[1.5rem] leading-snug">
                      <Link to={`/insights/articles/${a.id}`} prefetch="intent" className="hover:underline">
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-gray-700 line-clamp-2">{a.summary}</p>
                  </li>
                ))}
            </ul>
            <ArrowLink to={PAGES.insights.path} className="mt-3 inline-flex items-center">
              All Insights
            </ArrowLink>
          </ContentSection>
        </div>
        <div className="md:col-span-2">
          <ContentSection title="A Commitment to Stewardship">
            <figure className="cert guilloche p-5">
              <span className="block font-serif text-6xl leading-none text-gray-400 -mb-2" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="font-serif italic text-[1.45rem] leading-relaxed text-gray-800">
                For over five decades, our firm has operated on a simple principle: prudent management of capital with a focus on long-term value. We are not traders; we are owners of
                businesses. When you partner with us, you become a stakeholder in a collection of carefully selected enterprises that we believe have durable competitive advantages and
                competent, honest management.
              </blockquote>
              <figcaption className="mt-4 pt-3 border-t border-gray-300 text-right">
                <p className="font-serif font-bold">A. Chetty, Chairman</p>
                <TextLink to={PAGES.letters.path}>
                  <span className="text-sm">Read our Letters to Shareholders</span>
                </TextLink>
              </figcaption>
            </figure>
          </ContentSection>
        </div>
      </div>

      <ContentSection title="The C&S Press: The Tangible Asset of Knowledge">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <PublicationCard title="The Quarterly Review" subtitle="The definitive, hardbound journal for deep financial analysis." visual={<QuarterlyThumb />} />
          <PublicationCard title="The Global Ledger" subtitle="Our ambitious daily financial newspaper, printed in over 7,000 languages." visual={<LedgerThumb />} />
          <PublicationCard title="The Chetty Compendium" subtitle="The ultimate 10-volume encyclopedia covering the entire spectrum of finance." visual={<CompendiumThumb />} />
        </div>
        <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-8 pt-1">
          <p className="text-gray-700 flex-grow">
            In an era of fleeting digital information, we reaffirm our commitment to substance, clarity, and permanence. The C&S Press is our global print media division, dedicated to
            producing the world's most insightful, meticulously crafted financial publications.
          </p>
          <ArrowLink to={PAGES.press.path} className="inline-flex items-center flex-shrink-0">
            Explore The C&S Press
          </ArrowLink>
        </div>
      </ContentSection>

      <ContentSection title="Guiding Principles">
        <div className="cert grid grid-cols-1 md:grid-cols-3 md:divide-x divide-gray-200 py-5">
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
        <div className="cert p-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:divide-x divide-gray-200">
          <div>
            <h3 className="flex items-center gap-3 text-xl font-serif mb-3">
              <IconBadge name="life-buoy" />
              Debt Resolution: A Helping Hand
            </h3>
            <p className="text-gray-700">
              As a cornerstone of our CSR commitment, we offer a dedicated Debt Resolution service for individuals in financial distress. This is not a business line; it is a lifeline. We
              work alongside those facing trouble, providing expert guidance and compassionate support to help them regain their financial footing.
            </p>
          </div>
          <div className="md:pl-8">
            <h3 className="text-xl font-serif mb-3">Our Pillars of Stewardship</h3>
            <div className="space-y-4">
              <StewardshipItem icon="wind" title="Sustainable Operations">
                Our minimalist values guide our operations, from our energy-efficient green offices to our focus on resource efficiency, minimizing our corporate footprint.
              </StewardshipItem>
              <StewardshipItem icon="users" title="Community Philanthropy">
                We actively partner with NGOs, sponsor community events, and empower our employees to volunteer, ensuring we contribute positively to the societies we serve.
              </StewardshipItem>
            </div>
          </div>
        </div>
        <div className="text-right">
          <ArrowLink to={PAGES.citizenship.path} className="mt-1 inline-flex items-center">
            Explore Our Corporate Citizenship
          </ArrowLink>
        </div>
      </ContentSection>

      <div className="guilloche border-t-[3px] border-double border-gray-800 px-5 py-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ContentSection title="Regulatory & Client Information">
            <p>
              Regulated services are provided by the Chetty & Son entity registered for each activity. Registration details for each regulated entity are listed in our Regulatory
              Disclosures. Investments in securities market are subject to market risks; read all the related documents carefully before investing.
            </p>
            <p className="pt-3 border-t border-gray-200 text-gray-600">
              This website is for information only and does not constitute an offer or solicitation to buy or sell any security or service. Please review our full legal disclaimer for more
              information.
            </p>
            <ul className="space-y-2 pt-1">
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
            <p className="pt-3 border-t border-gray-200 text-gray-600">
              All official communications from the firm are published on this website. Please refer to the respective sections for authorised information.
            </p>
          </ContentSection>
        </div>
        <ContentSection title="Fraudulent Claims Notice">
          <p className="font-semibold text-gray-900">
            Unauthorised individuals or organisations may use the Chetty & Son name and logo to solicit money or personal information. Chetty & Son, its employees and its affiliates will never use
            social media or messaging apps to ask you to invest, to pay fees, or to share passwords, OTPs or UPI PINs.
          </p>
          <p>
            If you are contacted in this way by anyone claiming to represent Chetty & Son, do not respond or make any payment. Report financial fraud to the National Cyber Crime Helpline on 1930 or
            at{" "}
            <a href="https://cybercrime.gov.in" className="ink-link" rel="noopener noreferrer" target="_blank">
              cybercrime.gov.in
            </a>
            , and tell us through our <TextLink to={PAGES.contact.path}>contact page</TextLink>.
          </p>
        </ContentSection>
      </div>
    </div>
  );
}

/** The terminal's capabilities, as on the C&S Terminal page. */
const TERMINAL_PILLARS: { icon: IconName; title: string; text: string }[] = [
  { icon: "line-chart", title: "Market data", text: "Real-time prices, depth and history for equities, bonds, currencies, commodities and derivatives." },
  { icon: "gauge", title: "Analytics", text: "Screening, charting, portfolio and risk analytics, with qGR's research and alternative data overlaid." },
  { icon: "building", title: "Company data", text: "Financials, filings, ownership and estimates for listed and private companies." },
  { icon: "message-square", title: "News & messaging", text: "News, research and secure chat with our desks and your counterparties, on the same screen." },
];

/** The terminal's own section, laid out after a terminal product page: statement, screen, pillars, call to action. */
function TerminalSection({ summary }: { summary: string }) {
  return (
    <section aria-labelledby="terminal-title" className="bg-black text-white border-[4px] border-double border-white outline outline-1 outline-black">
      <div className="px-6 pt-7 pb-6 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-8 items-center">
        <div>
          <p className="engraved text-[1rem] text-gray-300">C&S Terminal</p>
          <h2 id="terminal-title" className="font-serif text-[2.8rem] leading-[1.05] mt-2">
            Every market, one screen, twenty-three hours a day.
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed">{summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`${PAGES.contact.path}?topic=platforms#message`} className="bg-white text-black font-semibold px-5 py-2.5 hover:bg-gray-200">
              Request a demo
            </Link>
            <Link to={PAGES.terminal.path} prefetch="intent" className="border border-white px-5 py-2.5 font-semibold hover:bg-white hover:text-black">
              Explore C&S Terminal
            </Link>
          </div>
        </div>
        <TerminalScreen />
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-4 border-t border-gray-700">
        {TERMINAL_PILLARS.map((p) => (
          <li key={p.title} className="p-5 border-b md:border-b-0 md:border-r last:border-r-0 border-gray-700 flex flex-col gap-3">
            <IconBadge name={p.icon} />
            <h3 className="font-serif text-[1.5rem]">{p.title}</h3>
            <p className="text-gray-300 text-base">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const FUNCTIONS = [
  ["MARKETS", "World markets monitor"],
  ["SCREEN", "Equity and bond screening"],
  ["COMPANY", "Financials and filings"],
  ["CURVE", "Yield curves and spreads"],
  ["NEWS", "Headlines and research"],
  ["CHAT", "Desks and counterparties"],
];

/** A schematic of the terminal: function keys on the left, the North Star compass at the centre of the workspace. */
function TerminalScreen() {
  return (
    <figure className="border border-gray-600 bg-[#0b0b0b] font-mono text-[1.05rem]" aria-label="Schematic of the C&S Terminal workspace">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-gray-700 text-gray-400">
        <span>C&S TERMINAL</span>
        <span>WORKSPACE 1</span>
      </div>
      <div className="grid grid-cols-[11rem_1fr]">
        <ol className="border-r border-gray-700 py-2">
          {FUNCTIONS.map(([code, label], i) => (
            <li key={code} className={`px-3 py-1 ${i === 0 ? "bg-white text-black" : "text-gray-300"}`}>
              <span className="block font-semibold">{code}</span>
              <span className={`block text-[0.9rem] ${i === 0 ? "text-gray-700" : "text-gray-500"}`}>{label}</span>
            </li>
          ))}
        </ol>
        <div className="flex items-center justify-center p-3">
          <NorthStar />
        </div>
      </div>
    </figure>
  );
}

/** The terminal's North Star: an engraved eight-point compass with the five capabilities at its bearings. */
function NorthStar() {
  const long = [0, 90, 180, 270];
  const short = [45, 135, 225, 315];
  const point = (deg: number, r: number) => [Math.sin((deg * Math.PI) / 180) * r, -Math.cos((deg * Math.PI) / 180) * r];
  const ray = (deg: number, r: number, w: number) => {
    const [tx, ty] = point(deg, r);
    const [lx, ly] = point(deg - 90, w);
    const [rx, ry] = point(deg + 90, w);
    return `${tx},${ty} ${lx},${ly} 0,0 ${rx},${ry}`;
  };
  const labels: [number, string][] = [
    [0, "MARKET DATA"],
    [72, "ANALYTICS"],
    [144, "NEWS"],
    [216, "MESSAGING"],
    [288, "COMPANY DATA"],
  ];
  return (
    <svg viewBox="-185 -112 370 224" className="w-full max-w-[34rem] h-auto" role="img" aria-label="North Star: market data, analytics, company data, news and messaging around C&S Terminal.">
      <g fill="none" stroke="#ffffff" strokeOpacity="0.25">
        <circle r="92" />
        <circle r="86" strokeDasharray="1 3" />
        <circle r="40" />
      </g>
      {short.map((d) => (
        <polygon key={d} points={ray(d, 54, 9)} fill="#0b0b0b" stroke="#ffffff" strokeWidth="1" />
      ))}
      {long.map((d) => (
        <g key={d}>
          <polygon points={ray(d, 80, 12)} fill="#0b0b0b" stroke="#ffffff" strokeWidth="1.2" />
          <polygon points={`${point(d, 80).join(",")} 0,0 ${point(d + 90, 12).join(",")}`} fill="#ffffff" />
        </g>
      ))}
      <circle r="5" fill="#ffffff" />
      {labels.map(([d, text]) => {
        const [x, y] = point(d, 104);
        return (
          <text key={text} x={x} y={y + 3} textAnchor={Math.abs(x) < 10 ? "middle" : x > 0 ? "start" : "end"} fill="#ffffff" fontSize="9" fontFamily="ui-monospace, monospace" letterSpacing="-0.25">
            {text}
          </text>
        );
      })}
    </svg>
  );
}

/** The original's stewardship item: an icon badge beside a bold title and a line of text. */
function StewardshipItem({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <IconBadge name={icon} />
      <div>
        <h4 className="font-bold">{title}</h4>
        <p className="text-gray-700">{children}</p>
      </div>
    </div>
  );
}
