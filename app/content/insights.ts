import { PAGES, type Page } from "../lib/site";

export { formatDate } from "../lib/format";

export type Category = { slug: string; page: Page };

export const CATEGORIES: Category[] = [
  { slug: "economic-research", page: PAGES.economicResearch },
  { slug: "product-analysis", page: PAGES.productAnalysis },
  { slug: "market-commentary", page: PAGES.commentary },
  { slug: "trade-and-geopolitics", page: PAGES.tradePolicy },
  { slug: "esg", page: PAGES.esg },
  { slug: "digital-assets", page: PAGES.digitalAssets },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export type Article = {
  id: string;
  title: string;
  category: string;
  /** ISO date. */
  date: string;
  author: string;
  summary: string;
  /** Paragraphs. Inline [label](href) links are allowed. */
  body: string[];
};

/** Research notes. They explain ideas and our process; they contain no market forecasts or invented statistics. */
export const articles: Article[] = [
  {
    id: "real-interest-rates",
    title: "Why we watch real interest rates",
    category: "economic-research",
    date: "2026-11-18",
    author: "A. Pillai, Research, New York",
    summary: "The return on safe money after inflation sets the bar every other investment has to clear.",
    body: [
      "A real interest rate is the rate on a safe bond minus the inflation expected over its life. It measures what a saver earns in purchasing power for taking no business risk at all.",
      "Every valuation we make compares a business with that alternative. When real rates are low, future profits are worth more today, and investors accept lower returns from shares. When real rates rise, the same profits are worth less, even if nothing about the business has changed.",
      "We do not try to forecast rates. Instead, we test each valuation at real rates well above today's. If a purchase only makes sense at today's rates, it does not have the margin of safety we require. See [Investment Philosophy](/philosophy).",
    ],
  },
  {
    id: "reading-a-jobs-report",
    title: "Reading a jobs report without overreacting",
    category: "economic-research",
    date: "2026-09-09",
    author: "A. Pillai, Research, New York",
    summary: "Monthly employment figures are estimates from surveys, and they are revised. The trend matters more than any one month.",
    body: [
      "The US Employment Situation report is one of the most closely watched releases in the world. Markets often move sharply in the minutes after it is published. Yet the headline change in payrolls is an estimate from a survey of employers, and the Bureau of Labor Statistics publishes the margin of error alongside it.",
      "The first estimate for each month is revised twice in the following months, and once more each year when the survey is benchmarked to fuller records. A month that looked weak can later look ordinary, and the reverse.",
      "We therefore look at the average over several months, and at whether different measures, such as hours worked, wages and the separate household survey, tell the same story. The dates of each release are listed in our [Economic Release Calendar](/insights/calendar).",
    ],
  },
  {
    id: "duration-in-plain-terms",
    title: "Duration in plain terms",
    category: "product-analysis",
    date: "2026-10-14",
    author: "L. Fernandes, Fixed Income, Mumbai",
    summary: "Duration tells you roughly how much a bond's price will move when interest rates change.",
    body: [
      "When interest rates rise, the price of an existing bond falls, because new bonds pay more. Duration measures how sensitive the price is to that change.",
      "As a rule of thumb, a bond with a duration of five years loses about 5% of its price if yields rise by one percentage point, and gains about 5% if they fall by one point. The rule is an approximation that works best for small changes in yields.",
      "Longer bonds and bonds with lower coupons have higher durations. This is why the C&S Capital Preservation Fund holds mostly short-dated securities: its aim is to protect capital, and a short duration limits how much rising rates can reduce its value. See the [fund page](/funds/capital-preservation).",
    ],
  },
  {
    id: "what-a-covered-call-gives-up",
    title: "What a covered call gives up",
    category: "product-analysis",
    date: "2026-07-22",
    author: "R. Menon, Portfolio Manager, New York",
    summary: "Selling call options on shares you own produces income today, in exchange for most of the gain if the shares rise sharply.",
    body: [
      "A covered call is a strategy in which an investor owns a share and sells someone else the right to buy it at a fixed price before a set date. The buyer of that right pays a premium, which the seller keeps whatever happens.",
      "If the share price stays below the fixed price, the seller keeps the share and the premium. If the price rises above it, the share is called away, and the seller gives up any gain above the fixed price. If the price falls, the premium offsets only a small part of the loss.",
      "The strategy suits investors who value steady income over growth. Our equity funds do not use it, because the largest gains in a concentrated portfolio usually come from a few holdings that rise far more than expected, and a covered call would sell those gains away.",
    ],
  },
  {
    id: "when-markets-fall",
    title: "What we do when markets fall",
    category: "market-commentary",
    date: "2026-11-04",
    author: "K. Chetty, Chief Executive Officer",
    summary: "A falling market is when preparation pays off. Our response follows the same steps every time.",
    body: [
      "Sharp falls in share prices are a normal part of investing, and they will happen again. We cannot predict when, so we prepare in advance.",
      "When prices fall, we do three things. We re-read the written thesis for each holding and ask whether the business, not the share price, has changed. We check that every fund has the cash it needs to meet redemptions without selling good holdings at poor prices. And we look at the list of businesses we would like to own, because some of them may now be offered at prices we have waited years for.",
      "We do not sell simply because prices are falling, and we do not borrow to buy more. The cash and low debt we keep in quiet times are what allow us to act calmly in difficult ones.",
    ],
  },
  {
    id: "why-we-do-not-forecast",
    title: "Why we do not forecast the market",
    category: "market-commentary",
    date: "2026-08-12",
    author: "A. Chetty, Chairman of the Board",
    summary: "We spend our time on what we can know about individual businesses, not on guessing where the market will go next.",
    body: [
      "We are often asked where the market is heading. Our honest answer is that we do not know, and we have not met anyone who knows reliably.",
      "What we can do is study individual businesses: how they earn money, what they are worth, and how management uses the cash they produce. Those judgements can be checked against facts, and over many years they are what decide our results.",
      "This is also why our commentary describes how we think rather than predicting prices. If you would like these notes by email, choose Price action alerts in the [Subscription Center](/investors/subscribe?topic=alerts).",
    ],
  },
  {
    id: "how-a-tariff-reaches-margins",
    title: "How a tariff reaches a company's margins",
    category: "trade-and-geopolitics",
    date: "2026-10-28",
    author: "T. Okafor, Research, London",
    summary: "A worked example of how an import tariff moves through a company's costs, prices and profits.",
    body: [
      "Consider a hypothetical manufacturer that sells machines for 100 each. Imported components make up 30 of its costs, and its profit is 10 per machine. Now suppose a 10% tariff is imposed on those components. Its costs rise by 3 per machine.",
      "If the company can raise its price by 3, its profit is unchanged, although it may sell fewer machines. If it cannot raise prices at all, its profit falls from 10 to 7, a fall of 30%, from a cost increase of only 3%. Most real cases fall between these two outcomes.",
      "The example shows why we ask two questions of every business exposed to trade policy: how much of its costs cross a border, and how much pricing power it has. Companies with strong brands or few competitors can usually pass costs on. Companies in crowded markets usually cannot.",
    ],
  },
  {
    id: "rules-of-origin",
    title: "Rules of origin and goods that cross borders twice",
    category: "trade-and-geopolitics",
    date: "2026-06-17",
    author: "T. Okafor, Research, London",
    summary: "Where a product comes from, for trade purposes, is decided by rules that are often more complex than it seems.",
    body: [
      "Trade agreements reduce tariffs only for goods that originate in the member countries. Rules of origin decide what counts: often a minimum share of the product's value must be added locally, or the product must be substantially transformed there.",
      "A machine assembled in one country from parts made in several others may or may not qualify. Companies that export therefore track the origin of their components carefully, and sometimes change suppliers to meet the rules.",
      "Durable Goods Corp., one of our [operating companies](/companies/durable-goods), exports machines to several regions. Its purchasing team reviews origin rules for each market each year, because a small change in a component's source can change the tariff its dealers pay.",
    ],
  },
  {
    id: "governance-first",
    title: "Why we assess governance first",
    category: "esg",
    date: "2026-09-30",
    author: "P. Natarajan, Fund Manager, Mumbai",
    summary: "For a minority shareholder, how a company is governed decides whether its profits ever reach them.",
    body: [
      "Environmental, social and governance factors are often discussed together. In our work, governance comes first, because it determines whether outside shareholders are treated fairly.",
      "We look at who controls the company and how, whether related-party transactions are disclosed and reasonable, how directors are chosen, and how management is paid. A company can have excellent products and still be a poor investment if its controlling shareholders take value for themselves.",
      "Environmental and social risks matter where they can affect a company's licence to operate, its costs or its customers. We assess them business by business rather than through a single score. Our own approach to the firm's footprint is described in [Corporate Citizenship](/citizenship).",
    ],
  },
  {
    id: "green-bonds-use-of-proceeds",
    title: "Green bonds: what use of proceeds means",
    category: "esg",
    date: "2026-05-20",
    author: "L. Fernandes, Fixed Income, Mumbai",
    summary: "A green bond commits the money raised to eligible projects. It does not make the issuer green.",
    body: [
      "A green bond is an ordinary bond whose issuer commits to spend the money raised on projects with environmental benefits, such as renewable energy or efficient buildings. Most issuers follow voluntary guidelines, such as the Green Bond Principles published by the International Capital Market Association.",
      "The bond's credit risk is the same as the issuer's other debt of the same rank. If the issuer gets into difficulty, green bondholders are paid alongside everyone else.",
      "When we consider a green bond, we judge the issuer's credit first, as for any bond. We then read the issuer's reports on how the money was spent. We do not pay a higher price for the label alone.",
    ],
  },
  {
    id: "why-no-cryptocurrencies",
    title: "Why our funds hold no cryptocurrencies",
    category: "digital-assets",
    date: "2026-08-26",
    author: "R. Menon, Portfolio Manager, New York",
    summary: "We value assets by the cash they produce. Cryptocurrencies produce none, so we cannot value them by our methods.",
    body: [
      "Our method is to estimate what an asset is worth from the cash it will produce for its owner, and to buy only at a price well below that estimate. A share produces profits; a bond produces interest; a building produces rent.",
      "Cryptocurrencies such as bitcoin produce no cash flows. Their price depends on what the next buyer will pay. That may rise or fall a great deal, but we have no way to judge whether a given price is cheap or expensive, and so no way to apply a margin of safety.",
      "This is a statement about our methods, not a prediction. Our funds' offering documents do not permit holdings of cryptocurrencies, and we have no plans to change them.",
    ],
  },
  {
    id: "tokenised-funds",
    title: "Tokenised funds: what changes and what does not",
    category: "digital-assets",
    date: "2026-04-15",
    author: "H. Tan, Research, Singapore",
    summary: "Recording fund units on a blockchain changes how ownership is recorded. It does not change what the fund owns.",
    body: [
      "Some fund managers now record ownership of fund units on a blockchain instead of, or as well as, a traditional register. These are often called tokenised funds.",
      "Tokenisation can make transfers faster and records easier to reconcile. But the risks of the investment are those of the assets the fund holds. A tokenised money market fund carries the risks of a money market fund; a tokenised equity fund carries equity risk.",
      "We follow these developments because they may change how fund registers are kept, including our own. For now, our funds are recorded by our registrar in the usual way. See [Registrar's Advisories](/reference/registrar-advisories).",
    ],
  },
];

export const sortedArticles = () => [...articles].sort((a, b) => b.date.localeCompare(a.date));
export const getArticle = (id: string) => articles.find((a) => a.id === id);
export const articlesIn = (slug: string) => sortedArticles().filter((a) => a.category === slug);

