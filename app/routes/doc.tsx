import { data } from "react-router";
import { DocBody } from "~/components/Blocks";
import { PageHeader } from "~/components/ui";
import { DOCS } from "~/content/docs";
import { pageByPath, pageMeta, trailFor } from "~/lib/site";
import type { Route } from "./+types/doc";

/** Serves every plain content page. The page is chosen by its path, so one module covers many routes. */
export function loader({ request }: Route.LoaderArgs) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  let path = new URL(request.url).pathname;
  if (base && path.startsWith(base)) path = path.slice(base.length);
  // Client-side navigations fetch "<path>.data"; the loader can see that suffix.
  path = path.replace(/\.data$/, "").replace(/\/+$/, "") || "/";
  const doc = DOCS[path];
  const page = pageByPath(path);
  if (!doc || !page) throw data(null, { status: 404, statusText: "Not Found" });
  return { path, page, doc, title: doc.heading ?? page.title };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return loaderData ? pageMeta(loaderData.page, loaderData.title) : [{ title: "Page not found | Chetty & Son" }];
}

export default function DocPage({ loaderData }: Route.ComponentProps) {
  const { path, doc, title, page } = loaderData;
  return (
    <article>
      <PageHeader title={title} lead={doc.lead} trail={trailFor(path, page.title)}>
        <DocBody doc={doc} path={path} />
      </PageHeader>
    </article>
  );
}
