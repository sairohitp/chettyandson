import { useSearchParams } from "react-router";
import { ArticleList } from "~/components/ArticleList";
import { MarketBoard } from "~/components/MarketBoard";
import { LinkList, Section, TextLink } from "~/components/ui";
import { LOCATIONS } from "~/content/firm";
import { sortedArticles } from "~/content/insights";
import { getCity } from "~/lib/markets";
import { PAGES, pageMeta } from "~/lib/site";
import { STATIC_SITE } from "~/lib/target";
import type { MarketResult } from "~/lib/quotes";
import { getMarket } from "~/server/market.server";
import type { Route } from "./+types/home";

export const meta = () => pageMeta(PAGES.home);

export function loader({ request }: Route.LoaderArgs) {
  const city = getCity(new URL(request.url).searchParams.get("city"));
  // Not awaited: the page streams while quotes load. The static build has no server to fetch quotes.
  const market: Promise<MarketResult> = STATIC_SITE
    ? Promise.resolve({ state: "unconfigured", quotes: [], missing: city.instruments, fetchedAt: null })
    : getMarket(city);
  return { now: Date.now(), market };
}

const BUSINESSES = [PAGES.investmentBanking, PAGES.markets, PAGES.research, PAGES.banking, PAGES.wealth, PAGES.assetManagement, PAGES.privateMarkets, PAGES.advisory];
const PLATFORMS = [PAGES.terminal, PAGES.portal, PAGES.treasury, PAGES.ledger, PAGES.assist, PAGES.equityPlans];
const toItems = (pages: { path: string; title: string; summary: string }[]) => pages.map((p) => ({ to: p.path, title: p.title, summary: p.summary }));

export default function Home({ loaderData }: Route.ComponentProps) {
  // Read from the address bar so the choice also works on the static copy, where loader data is fixed at build time.
  const [params] = useSearchParams();
  const city = getCity(params.get("city"));

  return (
    <div>
      <section className="mx-auto max-w-read text-center">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-balance sm:text-[2rem]">
          An Indian investment bank for companies, institutions and families, at home and abroad.
        </h1>
        <p className="mx-auto mt-5 max-w-[40rem] text-lg leading-relaxed text-muted text-pretty">
          We advise on mergers and acquisitions, raise equity and debt, trade and research markets, bank businesses and people, manage wealth and invest in private markets, from our headquarters in Mumbai.
        </p>
        <p className="mt-6">
          <TextLink to="/contact">Speak to our team</TextLink>
        </p>
      </section>

      <Section title="What we do" id="businesses" aside={<TextLink to="/what-we-do">All businesses</TextLink>}>
        <LinkList columns={2} items={toItems(BUSINESSES)} />
      </Section>

      <Section title="Markets" id="markets" aside={<TextLink to="/trading-hours">Trading hours</TextLink>}>
        <MarketBoard selected={city} initialNow={loaderData.now} market={loaderData.market} />
      </Section>

      <Section title="Platforms" id="platforms" aside={<TextLink to="/platforms">All platforms</TextLink>}>
        <LinkList columns={2} items={toItems(PLATFORMS)} />
      </Section>

      <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] [&>*]:mt-0">
        <Section title="Insights" id="insights" aside={<TextLink to="/insights">All insights</TextLink>}>
          <ArticleList items={sortedArticles().slice(0, 3)} />
        </Section>
        <Section title="Where we work" id="presence" aside={<TextLink to="/about/presence">Details</TextLink>}>
          <LinkList items={LOCATIONS.map((l) => ({ to: "/about/presence", title: l.city, summary: `${l.kind}. ${l.role}` }))} />
        </Section>
      </div>
    </div>
  );
}
