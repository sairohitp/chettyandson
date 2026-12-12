import { DataTable, Note, PageHeader, Section, TextLink } from "~/components/ui";
import { letters } from "~/content/letters";
import { formatDate } from "~/lib/format";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import { Link } from "react-router";

export const meta = () => pageMeta(PAGES.letters);

export default function Letters() {
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.letters.title}
        trail={trailFor(PAGES.letters.path, PAGES.letters.title)}
        lead="Each year the Chairman writes to shareholders about the year's results, the businesses we own, our mistakes and how we intend to use the company's capital."
      />
      <Section title="Letters" id="letters">
        <DataTable
          rows={letters}
          rowKey={(l) => String(l.year)}
          columns={[
            {
              header: "Letter",
              cell: (l) => (
                <Link to={`/investors/letters/${l.year}`} className="font-semibold text-accent hover:underline" prefetch="intent">
                  {l.year} letter to shareholders
                </Link>
              ),
            },
            { header: "Published", cell: (l) => formatDate(l.published) },
          ]}
        />
        <Note>
          Letters from 1975 to 2024 are collected in The Chetty Compendium and are available on request. Use the <TextLink to="/contact?topic=investor-relations">contact form</TextLink> and choose Investor relations.
        </Note>
      </Section>
    </div>
  );
}
