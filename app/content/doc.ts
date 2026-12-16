/**
 * Plain content pages are written as data and rendered by components/Blocks.tsx.
 * Inline text supports one piece of markup: [label](href), for internal paths, mailto: and https: links.
 */

export type Block =
  | string
  | { list: string[] }
  | { steps: string[] }
  | { points: { title: string; text: string; icon?: string }[] }
  | { facts: [label: string, value: string][] }
  | { pages: string[] }
  | { links: { href: string; title: string; text?: string }[] }
  | { table: { head: string[]; rows: string[][]; numeric?: number[]; caption?: string } }
  | { note: string }
  /** Contact cards, each with a mailbox at the firm's email domain. */
  | { contacts: { title: string; text: string; box: string }[] }
  /** Questions and answers, shown as an accordion. */
  | { faq: { q: string; a: string }[] }
  /** Documents a visitor can request a copy of. */
  | { docs: { title: string; meta?: string }[] }
  | { quote: string; by?: string }
  /** Large figures with a caption. Only facts the firm has confirmed. */
  | { stats: [value: string, label: string][] }
  | { widget: "growth-calculator" | "loan-calculator" | "office-directory" };

export type DocSection = { title: string; blocks: Block[] };

export type Doc = {
  /** Overrides the page title from lib/site.ts when the heading should differ from the menu label. */
  heading?: string;
  lead?: string;
  sections: DocSection[];
  /** Paths of related pages, listed in the sidebar. */
  related?: string[];
  /** The team named in the sidebar's contact card. Defaults to the team for the page's section. */
  contact?: { team: string; box: string; text?: string };
};

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Every href used in inline text and link blocks, for the link checker test. */
export function docLinks(doc: Doc): string[] {
  const hrefs: string[] = [];
  const scan = (s: string) => {
    for (const m of s.matchAll(LINK)) hrefs.push(m[2]);
  };
  if (doc.lead) scan(doc.lead);
  for (const s of doc.sections)
    for (const b of s.blocks) {
      if (typeof b === "string") scan(b);
      else if ("list" in b) b.list.forEach(scan);
      else if ("steps" in b) b.steps.forEach(scan);
      else if ("points" in b) b.points.forEach((p) => scan(p.text));
      else if ("facts" in b) b.facts.forEach(([, v]) => scan(v));
      else if ("pages" in b) hrefs.push(...b.pages);
      else if ("links" in b) hrefs.push(...b.links.map((l) => l.href));
      else if ("table" in b) b.table.rows.flat().forEach(scan);
      else if ("note" in b) scan(b.note);
      else if ("faq" in b) b.faq.forEach((f) => scan(f.a));
      else if ("contacts" in b) b.contacts.forEach((c) => scan(c.text));
    }
  if (doc.related) hrefs.push(...doc.related);
  return hrefs;
}

/** Plain text of a doc, used by the search index. */
export function docText(doc: Doc): string {
  const strip = (s: string) => s.replace(LINK, "$1");
  const parts: string[] = [];
  if (doc.lead) parts.push(strip(doc.lead));
  for (const s of doc.sections) {
    parts.push(s.title);
    for (const b of s.blocks) {
      if (typeof b === "string") parts.push(strip(b));
      else if ("list" in b) parts.push(...b.list.map(strip));
      else if ("steps" in b) parts.push(...b.steps.map(strip));
      else if ("points" in b) parts.push(...b.points.map((p) => `${p.title} ${strip(p.text)}`));
      else if ("facts" in b) parts.push(...b.facts.map(([k, v]) => `${k} ${strip(v)}`));
      else if ("table" in b) parts.push(...b.table.rows.flat().map(strip));
      else if ("note" in b) parts.push(strip(b.note));
      else if ("faq" in b) parts.push(...b.faq.map((f) => `${f.q} ${strip(f.a)}`));
      else if ("contacts" in b) parts.push(...b.contacts.map((c) => `${c.title} ${strip(c.text)}`));
      else if ("docs" in b) parts.push(...b.docs.map((d) => d.title));
      else if ("quote" in b) parts.push(b.quote);
    }
  }
  return parts.join(" ");
}

export const INLINE_LINK = LINK;
