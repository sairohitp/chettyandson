import { describe, expect, it } from "vitest";
import routes from "../routes";
import { futureValue } from "~/components/Blocks";
import { search } from "~/lib/search";
import { PAGES } from "~/lib/site";
import { allPaths } from "~/lib/urls";
import { docLinks } from "./doc";
import { FIRM } from "./firm";
import { DOCS } from "./docs";
import { articles, CATEGORIES } from "./insights";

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
    for (const href of Object.values(DOCS).flatMap(docLinks)) expect(href).toMatch(/^(\/|https:\/\/|mailto:)/);
  });
});

describe("copy rules", () => {
  const text = JSON.stringify({ DOCS, articles, PAGES });

  it("has no em dashes or emoji", () => {
    expect(text).not.toMatch(/—/);
    expect(text).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it("publishes email addresses only on the firm's own domain, and none until it is set", () => {
    for (const m of text.matchAll(/[\w.+-]+@([\w-]+\.)+[a-z]+/gi)) {
      expect(FIRM.emailDomain, `address ${m[0]} published before the domain is set`).not.toBeNull();
      expect(m[0].endsWith(`@${FIRM.emailDomain}`)).toBe(true);
    }
  });

  it("does not describe the firm as fictional, a demonstration or illustrative", () => {
    expect(text).not.toMatch(/fictional|demonstration|illustrative|\.example\b/i);
  });

  it("does not cite repealed tax sections", () => {
    expect(text).not.toMatch(/80C/);
  });

  it("files every article under a known category", () => {
    const slugs = new Set(CATEGORIES.map((c) => c.slug));
    for (const a of articles) expect(slugs.has(a.category)).toBe(true);
  });
});

describe("search", () => {
  it("finds services, platforms, insights and legal pages, best match first", () => {
    expect(search("terminal")[0].path).toBe("/platforms/terminal");
    expect(search("prime brokerage")[0].path).toBe("/global-markets/prime-services");
    expect(search("open offer")[0].path).toBe("/insights/articles/open-offers-explained");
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
