import { Link } from "react-router";
import { ArticleList } from "~/components/ArticleList";
import { MarketBoard } from "~/components/MarketBoard";
import { LinkList, Section, TextLink } from "~/components/ui";
import { companies } from "~/content/companies";
import { funds } from "~/content/funds";
import { sortedArticles } from "~/content/insights";
import { letters } from "~/content/letters";
import { formatDate } from "~/lib/format";
import { getCity } from "~/lib/markets";
import { PAGES, pageMeta } from "~/lib/site";
import { getMarket } from "~/server/market.server";
import type { Route } from "./+types/home";

export const meta = () => pageMeta(PAGES.home);

export function loader({ request }: Route.LoaderArgs) {
  const city = getCity(new URL(request.url).searchParams.get("city"));
  // Not awaited: the page streams while quotes load.
  return { cityId: city.id, now: Date.now(), market: getMarket(city) };
}

const NOTICES = [
  { to: "/investors/annual-meeting", title: "2027 Annual Meeting planned for May 13, 2027", meta: "Investor relations" },
  { to: "/investors/reports", title: "Third-quarter 2026 results published", meta: "November 6, 2026" },
  { to: "/reference/notices", title: "Stable Growth Fund benchmark changed", meta: "June 2, 2026" },
];

export default function Home({ loaderData }: Route.ComponentProps) {
  const city = getCity(loaderData.cityId);
  const letter = letters[0];
  const excerpt = letter.sections[0].paragraphs[1];

  return (
    <div>
      <section className="mx-auto max-w-read text-center">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-balance sm:text-[2rem]">
          A family-managed holding company and fund manager, investing for the long term since 1970.
        </h1>
        <p className="mx-auto mt-5 max-w-[40rem] text-lg leading-relaxed text-muted text-pretty">
          We own four operating businesses in India, manage six mutual funds in the United States and India, and work from six offices between New York and Sydney.
        </p>
      </section>

      <Section title="Markets" id="markets" aside={<TextLink to="/reference/holidays">Trading hours</TextLink>}>
        <MarketBoard selected={city} initialNow={loaderData.now} market={loaderData.market} />
      </Section>

      <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-2 [&>*]:mt-0">
        <Section title="Operating companies" id="companies" aside={<TextLink to="/companies">All companies</TextLink>}>
          <LinkList items={companies.map((c) => ({ to: `/companies/${c.id}`, title: c.name, summary: c.brief }))} />
        </Section>
        <Section title="Mutual funds" id="funds" aside={<TextLink to="/funds">All funds</TextLink>}>
          <LinkList items={funds.map((f) => ({ to: `/funds/${f.id}`, title: f.name, summary: `${f.type}. Managed by ${f.manager}.` }))} />
        </Section>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] [&>*]:mt-0">
        <Section title="From the research desk" id="research" aside={<TextLink to="/insights">All insights</TextLink>}>
          <ArticleList items={sortedArticles().slice(0, 3)} />
        </Section>
        <div>
          <Section title="From the Chairman's letter" id="letter">
            <blockquote className="leading-relaxed">
              <p>{excerpt}</p>
              <footer className="mt-3 text-sm text-muted">
                {letter.signature}, <time dateTime={letter.published}>{formatDate(letter.published)}</time>
              </footer>
            </blockquote>
            <p className="mt-4">
              <Link to={`/investors/letters/${letter.year}`} className="font-semibold text-accent hover:underline" prefetch="intent">
                Read the {letter.year} letter
              </Link>
            </p>
          </Section>
          <Section title="Notices" id="notices">
            <LinkList items={NOTICES} />
          </Section>
        </div>
      </div>
    </div>
  );
}
