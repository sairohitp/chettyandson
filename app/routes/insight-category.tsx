import { data } from "react-router";
import { DocBody } from "~/components/Blocks";
import { PageHeader } from "~/components/ui";
import type { Doc } from "~/content/doc";
import { articlesIn, CATEGORIES, formatDate, getCategory } from "~/content/insights";
import { pageMeta, trailFor } from "~/lib/site";
import type { Route } from "./+types/insight-category";

export function loader({ params }: Route.LoaderArgs) {
  const category = getCategory(params.category);
  if (!category) throw data(null, { status: 404, statusText: "Not Found" });
  const items = articlesIn(category.slug);
  const doc: Doc = {
    sections: [
      {
        title: "Notes",
        blocks: items.length
          ? [{ links: items.map((a) => ({ href: `/insights/articles/${a.id}`, title: a.title, text: `${formatDate(a.date)} | ${a.author}. ${a.summary}` })) }]
          : ["No notes have been published in this topic yet."],
      },
      { title: "Other topics", blocks: [{ pages: CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => c.page.path) }] },
      { title: "Stay informed", blocks: ["Receive new notes in this topic by email: choose your topics on [Email Updates](/subscribe). Print editions are published by [The C&S Press](/publications)."] },
    ],
    related: ["/insights", "/about/global-research", "/publications"],
    contact: { team: "Research", box: "markets", text: "Questions about our research for institutional clients." },
  };
  return { category, doc };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return loaderData ? pageMeta(loaderData.category.page) : [{ title: "Page not found | Chetty & Son" }];
}

export default function InsightCategory({ loaderData }: Route.ComponentProps) {
  const { category, doc } = loaderData;
  return (
    <PageHeader title={category.page.title} trail={trailFor(category.page.path, category.page.title)} lead={category.page.summary}>
      <DocBody doc={doc} path={category.page.path} />
    </PageHeader>
  );
}
