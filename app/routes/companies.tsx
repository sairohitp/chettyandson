import { Link } from "react-router";
import { Facts, Note, PageHeader, Section, TextLink } from "~/components/ui";
import { companies } from "~/content/companies";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.companies);

export default function Companies() {
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.companies.title}
        trail={trailFor(PAGES.companies.path, PAGES.companies.title)}
        lead="Chetty & Son owns four businesses in India, outright or in majority. None is listed on a stock exchange. Each has its own management, and the corporate office decides only how their surplus cash is used."
      />
      {companies.map((c) => (
        <Section key={c.id} title={c.name} id={c.id} aside={c.sector}>
          <p className="mb-5 leading-relaxed">{c.brief}</p>
          <Facts
            rows={[
              ["Headquarters", c.headquarters],
              ["Owned since", String(c.acquired)],
              ["Our ownership", `${c.ownership}%`],
              ["Employees", c.employees],
            ]}
          />
          <p className="mt-4">
            <Link to={`/companies/${c.id}`} className="font-semibold text-accent hover:underline" prefetch="intent">
              Financial summary and history of {c.name}
            </Link>
          </p>
        </Section>
      ))}
      <Note>
        Figures for the operating companies are in Indian rupees crore, for fiscal years ending March 31. How we choose and manage businesses is described in our{" "}
        <TextLink to="/philosophy">Investment Philosophy</TextLink>.
      </Note>
    </div>
  );
}
