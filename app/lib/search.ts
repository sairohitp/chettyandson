import { articles, getCategory } from "~/content/insights";
import { DOCS } from "~/content/docs";
import { docText } from "~/content/doc";
import { groupFor, PAGES, type Page } from "~/lib/site";

export type SearchHit = { path: string; title: string; section: string; summary: string };

type Entry = SearchHit & { keywords: string; body: string };

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

let INDEX: Entry[] | undefined;

function buildIndex(): Entry[] {
  const pages: Entry[] = (Object.values(PAGES) as Page[])
    .filter((p) => p.path !== "/search")
    .map((p) => ({
      path: p.path,
      title: p.title,
      section: groupFor(p.path)?.label ?? "Site",
      summary: p.summary,
      keywords: norm((p.keywords ?? []).join(" ")),
      body: norm(DOCS[p.path] ? docText(DOCS[p.path]) : ""),
    }));
  const articleEntries: Entry[] = articles.map((a) => ({
    path: `/insights/articles/${a.id}`,
    title: a.title,
    section: getCategory(a.category)?.page.title ?? "Insights",
    summary: a.summary,
    keywords: norm(a.author),
    body: norm(a.body.join(" ")),
  }));
  return [...pages, ...articleEntries];
}

/** Ranks entries by where each query word appears: title, then keywords, then summary, then body. Every word must match. */
export function search(query: string, limit = 50): SearchHit[] {
  const words = norm(query).split(" ").filter((w) => w.length > 1);
  if (words.length === 0) return [];
  INDEX ??= buildIndex();
  const scored: { hit: SearchHit; score: number }[] = [];
  for (const e of INDEX) {
    const title = norm(e.title);
    const summary = norm(e.summary);
    let score = 0;
    let all = true;
    for (const w of words) {
      const s =
        (title.split(" ").includes(w) ? 12 : title.includes(w) ? 8 : 0) +
        (e.keywords.includes(w) ? 5 : 0) +
        (summary.includes(w) ? 3 : 0) +
        (e.body.includes(w) ? 1 : 0);
      if (s === 0) {
        all = false;
        break;
      }
      score += s;
    }
    if (all) scored.push({ hit: { path: e.path, title: e.title, section: e.section, summary: e.summary }, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.hit.title.localeCompare(b.hit.title))
    .slice(0, limit)
    .map((s) => s.hit);
}
