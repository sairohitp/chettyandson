import { data } from "react-router";
import { PageHeader, TextLink } from "~/components/ui";
import { getLetter } from "~/content/letters";
import { formatDate } from "~/lib/format";
import { PAGES, pageMeta } from "~/lib/site";
import type { Route } from "./+types/letter";

export function loader({ params }: Route.LoaderArgs) {
  const letter = /^\d{4}$/.test(params.year) ? getLetter(Number(params.year)) : undefined;
  if (!letter) throw data(null, { status: 404, statusText: "Not Found" });
  return { letter };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Letter not found | Chetty & Son" }];
  const { letter } = loaderData;
  return pageMeta({ path: `/investors/letters/${letter.year}`, title: `${letter.year} Letter to Shareholders`, summary: `The Chairman's letter to shareholders for ${letter.year}.` });
}

export default function LetterPage({ loaderData }: Route.ComponentProps) {
  const { letter } = loaderData;
  return (
    <article className="mx-auto max-w-read">
      <PageHeader
        title={`${letter.year} Letter to Shareholders`}
        trail={[{ label: "Home", to: "/" }, { label: "Investor Relations", to: "/investors" }, { label: PAGES.letters.title, to: PAGES.letters.path }, { label: String(letter.year) }]}
      />
      <p className="-mt-4 mb-10 text-sm text-muted">
        Published <time dateTime={letter.published}>{formatDate(letter.published)}</time>
      </p>
      <div className="prose">
        {letter.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
        <p className="mt-10 italic">{letter.signature}</p>
      </div>
      <p className="mt-10 border-t border-rule pt-4 text-sm text-muted">
        The audited results are in the <TextLink to="/investors/reports">annual report</TextLink>. Details of the meeting are on the <TextLink to="/investors/annual-meeting">Annual Meeting</TextLink> page.
      </p>
    </article>
  );
}
