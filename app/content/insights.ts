import { PAGES, type Page } from "../lib/site";
import { analysis, commentary, cryptoArticles, esgArticles, research, tradeWarsArticles } from "./original/insights";

export { formatDate } from "../lib/format";

export type Category = { slug: string; page: Page };

export const CATEGORIES: Category[] = [
  { slug: "capital-markets", page: PAGES.capitalMarketsInsights },
  { slug: "private-capital", page: PAGES.privateCapitalInsights },
  { slug: "wealth-and-family", page: PAGES.wealthInsights },
  { slug: "economic-research", page: PAGES.economicResearch },
  { slug: "product-analysis", page: PAGES.productAnalysis },
  { slug: "market-commentary", page: PAGES.marketCommentary },
  { slug: "trade-and-geopolitics", page: PAGES.tradeWars },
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
  /** The team that wrote it. */
  author: string;
  summary: string;
  /** Paragraphs. Inline [label](href) links are allowed. */
  body: string[];
};

/**
 * Explainers. They describe how things work and how we think; they contain no forecasts, recommendations or statistics
 * that we have not checked against the rule or source they describe.
 */
export const articles: Article[] = [
  {
    id: "how-an-ipo-comes-to-market",
    title: "How an IPO comes to market in India",
    category: "capital-markets",
    date: "2026-12-08",
    author: "Equity Capital Markets",
    summary: "From the draft offer document to the first day of trading, the steps every mainboard listing follows.",
    body: [
      "An initial public offering starts long before investors hear about it. The company and its bankers spend months on readiness: audited accounts, governance, related-party clean-up and a story that investors will believe. The first public step is the draft red herring prospectus, filed with SEBI and the stock exchanges for review.",
      "Once SEBI has issued its observations and the company has addressed them, it files the red herring prospectus with the Registrar of Companies and announces a price band. Anchor investors, large institutions that commit before the public, are allotted shares one working day before the issue opens. Half of an anchor investor's shares are locked in for 30 days after allotment and the other half for 90 days, so their commitment is real.",
      "The issue then stays open for at least three working days. Individuals apply through their bank or broker using ASBA or UPI, so their money is blocked rather than transferred until shares are allotted. After the issue closes, the final price is set within the band, shares are allotted and listing follows within three working days.",
      "Most of a listing's success is decided before the offer opens: in how the company is prepared and in the [roadshow](/insights/articles/what-happens-on-a-roadshow). See [Equity Capital Markets](/investment-banking/equity-capital-markets).",
    ],
  },
  {
    id: "open-offers-explained",
    title: "How an open offer works under India's takeover rules",
    category: "capital-markets",
    date: "2026-11-24",
    author: "Mergers & Acquisitions",
    summary: "Why buying a quarter of a listed company obliges the buyer to offer to buy more from everyone else.",
    body: [
      "SEBI's takeover regulations protect minority shareholders when control of a listed company changes hands. The principle is simple: if someone acquires enough influence to change the company's direction, the other shareholders should have the chance to sell on fair terms.",
      "The main trigger is crossing 25 per cent of the voting rights. An acquirer that does so, alone or with persons acting in concert, must make an open offer to buy at least a further 26 per cent of the company from public shareholders. Acquiring control by other means, or indirectly through a deal higher up the ownership chain, is also a trigger. A shareholder already holding between 25 and 75 per cent may add up to 5 per cent in a financial year without an offer; more than that triggers one.",
      "The offer price must be at least the highest of several benchmarks set out in the regulations, including the price the acquirer agreed to pay. The acquirer appoints a SEBI-registered merchant banker as manager to the offer, who checks that the money to pay for the shares is in place before the offer opens.",
      "Getting the structure right early, including whether an offer will be triggered at all, often decides whether a deal works. See [Mergers & Acquisitions](/investment-banking/mergers-and-acquisitions).",
    ],
  },
  {
    id: "what-happens-on-a-roadshow",
    title: "What happens on a roadshow",
    category: "capital-markets",
    date: "2026-11-10",
    author: "Equity Capital Markets",
    summary: "The meetings where an offering is really sold, and how management teams prepare for them.",
    body: [
      "A roadshow is a series of meetings between a company's management and the investors who might buy its shares or bonds. For a large offering it can mean dozens of meetings in a few days, in Mumbai and in financial centres abroad, one-on-one with the investors who matter most and in groups for the rest.",
      "Investors use the meetings to judge the people as much as the numbers. They want to know whether management understands its own business, how it allocates capital and what it will do when things go wrong. The best roadshows answer those questions before they are asked.",
      "Everything said must be consistent with the offer document. Management cannot share material information with some investors that is not available to all, so preparation includes rehearsing what can and cannot be said.",
      "Companies that meet investors regularly, in non-deal roadshows between transactions, start their offerings with an audience that already knows them. See [Equity Capital Markets](/investment-banking/equity-capital-markets).",
    ],
  },
  {
    id: "private-credit-explained",
    title: "Private credit, explained",
    category: "private-capital",
    date: "2026-12-01",
    author: "Private Markets",
    summary: "What private credit funds lend against, why borrowers choose them over banks, and what investors are paid for.",
    body: [
      "Private credit is lending by funds rather than banks or the bond market. The borrower negotiates directly with one lender or a small group, and the loan is held to maturity rather than traded.",
      "Borrowers accept a higher interest rate in exchange for things a bank or bond cannot easily offer: speed, certainty, flexible repayment, or lending against assets and cash flows that a bank's rules do not recognise. Typical uses are acquisitions, growth capital, refinancing and completing a project.",
      "Investors are paid for illiquidity and for the work of underwriting and monitoring each loan. The returns depend almost entirely on avoiding losses, which is why security, covenants and the lender's ability to act early matter more than the headline rate. In India, private credit funds are commonly set up as Category II alternative investment funds registered with SEBI.",
      "See [Private Credit](/private-markets/private-credit).",
    ],
  },
  {
    id: "co-investing-explained",
    title: "Co-investing, explained",
    category: "private-capital",
    date: "2026-10-27",
    author: "Private Markets",
    summary: "Investing directly alongside a fund in a single company, and what to check before you do.",
    body: [
      "A co-investment is a direct stake in one company, made alongside a private equity or credit fund that is leading the transaction. The co-investor gets exposure to a deal it has chosen, usually with lower fees than the fund charges.",
      "The lead investor does the sourcing, negotiation and monitoring; the co-investor relies on that work. The questions that matter are therefore about alignment: how much of its own capital the lead is committing, whether the co-investor gets the same terms and information, and what happens if the company needs more money.",
      "Co-investing concentrates risk in a single company, so it suits investors who already have a diversified portfolio and the capacity to evaluate a deal quickly. See [Private Markets](/private-markets).",
    ],
  },
  {
    id: "why-families-set-up-a-family-office",
    title: "Why families set up a family office",
    category: "wealth-and-family",
    date: "2026-11-17",
    author: "Wealth Management",
    summary: "Governance, not size, is the reason to have one, and the structure that works.",
    body: [
      "A family office manages a family's wealth the way an institution manages its own: with a policy, a committee and accountable professionals. The reason to set one up is less about the size of the wealth than about its complexity, such as several generations, a family business, assets in more than one country and members with different needs.",
      "The structure that works is a clear chain of responsibility. The family sets objectives and risk appetite. A chief executive runs the office. An investment committee sets policy and approves significant commitments. A chief investment officer runs the portfolio within that policy, supported by analysts who research and monitor every holding.",
      "Chetty & Son is governed this way, and so are many of the families we serve. Families who do not want to build an office of their own can use ours. See [Family Office Services](/wealth-management/family-office) and [Ownership & Governance](/about/governance).",
    ],
  },
  {
    id: "planning-a-family-business-succession",
    title: "Planning a family business succession",
    category: "wealth-and-family",
    date: "2026-10-13",
    author: "Wealth Management",
    summary: "Separating ownership, management and family, and starting years before it is needed.",
    body: [
      "When a family business fails to pass to the next generation, the cause is often not the business itself. Ownership, management and family membership get treated as one question when they are three.",
      "Ownership decides who benefits and who votes. Management decides who runs the company, and should go to whoever is best placed, family or not. Family membership brings belonging and a voice, but not automatically a job or a board seat. Writing these rules down in a family constitution, while the founder can still explain the reasoning, prevents most disputes.",
      "The legal and tax work, such as wills, private trusts and holding structures, follows from those decisions, not the other way round. Starting five to ten years before a transition leaves time to develop successors and to change course. See [Family Office Services](/wealth-management/family-office).",
    ],
  },
];

export const sortedArticles = () => [...articles].sort((a, b) => b.date.localeCompare(a.date));
export const getArticle = (id: string) => articles.find((a) => a.id === id);
export const articlesIn = (slug: string) => sortedArticles().filter((a) => a.category === slug);

/** The original design's research notes, restored under their original topics. */
const ORIGINAL: [slug: string, items: { id: string; title: string; date: string; author: string; summary: string; content: string[] }[]][] = [
  ["economic-research", research],
  ["product-analysis", analysis],
  ["market-commentary", commentary],
  ["trade-and-geopolitics", tradeWarsArticles],
  ["esg", esgArticles],
  ["digital-assets", cryptoArticles],
];
for (const [category, items] of ORIGINAL)
  for (const a of items) articles.push({ id: a.id, title: a.title, category, date: a.date, author: a.author, summary: a.summary, body: a.content });
