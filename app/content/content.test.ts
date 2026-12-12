import { describe, expect, it } from "vitest";
import routes from "../routes";
import { futureValue } from "~/components/Blocks";
import { search } from "~/lib/search";
import { PAGES } from "~/lib/site";
import { allPaths } from "~/lib/urls";
import { companies } from "./companies";
import { docLinks } from "./doc";
import { DOCS } from "./docs";
import { funds } from "./funds";
import { articles, CATEGORIES } from "./insights";
import { letters } from "./letters";

type R = { path?: string; id?: string; index?: boolean };
const routeList = (routes as R[]).filter((r) => r.path !== "*");

function matchRoute(path: string): R | undefined {
  const segs = path.split("/").filter(Boolean);
  const candidates = routeList.filter((r) => {
    if (r.index) return segs.length === 0;
    const rs = (r.path ?? "").split("/").filter(Boolean);
    return rs.length === segs.length && rs.every((s, i) => s.startsWith(":") || s === segs[i]);
  });
  // Prefer the route with the most static segments, as React Router does.
  const params = (r: R) => (r.path ?? "").split(":").length;
  return candidates.sort((a, b) => params(a) - params(b))[0];
}

const paths = new Set(allPaths());

describe("routes and links", () => {
  it("routes every page and entity to a module, and every content route to its document", () => {
    for (const p of paths) {
      const r = matchRoute(p);
      expect(r, `no route for ${p}`).toBeDefined();
      if (r?.id?.startsWith("doc/")) expect(DOCS[p], `no document for ${p}`).toBeDefined();
    }
  });

  it("gives every document a page entry, so its title and summary exist", () => {
    for (const p of Object.keys(DOCS)) expect(paths.has(p), `document ${p} has no page entry`).toBe(true);
  });

  it("only links to pages that exist", () => {
    const internal = [
      ...Object.values(DOCS).flatMap(docLinks),
      ...articles.flatMap((a) => a.body.flatMap((b) => [...b.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]))),
    ].filter((h) => h.startsWith("/"));
    for (const href of internal) expect(paths.has(href.split(/[?#]/)[0]), `broken link ${href}`).toBe(true);
  });

  it("uses only https and mailto for external links", () => {
    for (const href of Object.values(DOCS).flatMap(docLinks)) expect(href).toMatch(/^(\/|https:\/\/|mailto:[^@]+@chettyandson\.example$)/);
  });
});

describe("copy rules", () => {
  const text = JSON.stringify({ DOCS, articles, letters, funds, companies, PAGES });

  it("has no em dashes or emoji", () => {
    expect(text).not.toMatch(/—/);
    expect(text).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it("uses reserved example domains for every email address", () => {
    for (const m of text.matchAll(/[\w.+-]+@([\w-]+\.)+[a-z]+/gi)) expect(m[0]).toMatch(/\.example$/);
  });

  it("does not cite repealed tax sections", () => {
    expect(text).not.toMatch(/80C/);
  });
});

describe("financial data", () => {
  it("balance sheets balance", () => {
    for (const c of companies)
      for (const b of c.balanceSheet) {
        const id = `${c.name} ${b.year}`;
        expect(b.equityShareCapital + b.reservesAndSurplus, `${id} equity`).toBe(b.shareholderFunds);
        expect(b.shareholderFunds + b.nonCurrentLiabilities + b.currentLiabilities, `${id} liabilities`).toBe(b.totalLiabilities);
        expect(b.tangibleAssets + b.intangibleAssets + b.nonCurrentInvestments, `${id} non-current`).toBeLessThanOrEqual(b.nonCurrentAssets);
        expect(b.nonCurrentAssets + b.currentAssets, `${id} assets`).toBe(b.totalAssets);
        expect(b.totalAssets, `${id} totals`).toBe(b.totalLiabilities);
        expect(b.cashAndEquivalents, `${id} cash`).toBeLessThanOrEqual(b.currentAssets);
      }
  });

  it("fund allocations sum to 100% and holdings fit inside the fund", () => {
    for (const f of funds) {
      const total = f.allocation.reduce((s, a) => s + a.weight, 0);
      expect(Math.abs(total - 100), `${f.name} allocation ${total}`).toBeLessThan(0.05);
      expect(f.holdings.reduce((s, h) => s + h.weight, 0)).toBeLessThan(100);
    }
  });

  it("NAV history is newest first, month-end, and positive", () => {
    for (const f of funds) {
      const ds = f.navHistory.map((r) => r.date);
      expect([...ds].sort().reverse()).toEqual(ds);
      for (const r of f.navHistory) {
        const next = new Date(`${r.date}T00:00:00Z`);
        next.setUTCDate(next.getUTCDate() + 1);
        expect(next.getUTCDate(), `${f.name} ${r.date} is not a month end`).toBe(1);
        expect(r.nav).toBeGreaterThan(0);
      }
    }
  });

  it("every article belongs to a known category", () => {
    const slugs = new Set(CATEGORIES.map((c) => c.slug));
    for (const a of articles) expect(slugs.has(a.category)).toBe(true);
  });
});

describe("search", () => {
  it("finds funds, companies and pages, best match first", () => {
    expect(search("elss")[0].path).toBe("/funds/tax-saver");
    expect(search("frontier rail")[0].path).toBe("/companies/frontier-rail");
    expect(search("privacy")[0].path).toBe("/legal/privacy");
    expect(search("x")).toEqual([]);
    expect(search("zzqqxx")).toEqual([]);
  });
});

describe("growth calculator", () => {
  it("compounds monthly", () => {
    expect(futureValue(1000, 0, 0, 10)).toBe(1000);
    expect(futureValue(0, 100, 0, 1)).toBe(1200);
    expect(futureValue(1000, 0, 12, 1)).toBeCloseTo(1126.83, 2);
  });
});
