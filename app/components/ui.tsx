import type { ReactNode } from "react";
import { Link } from "react-router";
import { Icon, type IconName } from "./icons";

/*
 * Building blocks of the original design, with its class names kept as written.
 * Sizes are in rem against the 11px root set in app.css.
 */

/** The one icon treatment on the site: a line icon centred in a ruled circle, always the same size. */
export function IconBadge({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <span className={`flex-shrink-0 w-[4.4rem] h-[4.4rem] bg-white border border-gray-900 rounded-full inline-flex items-center justify-center ${className}`}>
      <Icon name={name} className="w-[2.2rem] h-[2.2rem] text-gray-900" />
    </span>
  );
}

type Crumb = { label: string; to?: string };

/** A section: an engraved small-capital title over a double rule, after the firm's emblem, then the body. */
export function ContentSection({ title, id, children }: { title: ReactNode; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="w-full">
      <h2 className="engraved text-[1.3rem] text-gray-900 rule-double pb-2 mb-5">{title}</h2>
      <div className="section-body text-base leading-relaxed">{children}</div>
    </section>
  );
}

/** Lead paragraph directly under a page's title. */
export function Lead({ children }: { children: ReactNode }) {
  return <p className="font-serif text-[1.4rem] leading-relaxed text-gray-800 mb-8">{children}</p>;
}

/** A sub-section inside a page: a rule, then a larger heading. */
export function SubSection({ title, id, center = false, children }: { title: string; id?: string; center?: boolean; children: ReactNode }) {
  return (
    <div id={id} className="pt-6 border-t border-gray-300">
      <h3 className={`mb-5 text-2xl font-serif ${center ? "text-center" : ""}`}>{title}</h3>
      {children}
    </div>
  );
}

export function Breadcrumb({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="breadcrumb" className="mb-6 text-base">
      <ol className="flex items-center flex-wrap gap-y-1 text-gray-600">
        {trail.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center">
            {item.to && index < trail.length - 1 ? (
              <Link to={item.to} className="hover:underline hover:text-black">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-gray-800">
                {item.label}
              </span>
            )}
            {index < trail.length - 1 && (
              <span className="mx-2" aria-hidden="true">
                &rarr;
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A framed panel with a guilloche title band, for grouping related items. */
export function Panel({ title, className = "", children }: { title?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`cert ${className}`}>
      {title && (
        <div className="guilloche border-b border-gray-800 px-4 py-2">
          <h3 className="engraved text-[1.05rem] text-gray-900">{title}</h3>
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}

/** Page title block used by every inner page: optional breadcrumb, the section title and the lead. */
export function PageHeader({ title, lead, trail, children }: { title: string; lead?: ReactNode; trail?: Crumb[]; children: ReactNode }) {
  return (
    <>
      {trail && trail.length > 2 && <Breadcrumb trail={trail} />}
      <ContentSection title={title}>
        {lead && <Lead>{lead}</Lead>}
        {children}
      </ContentSection>
    </>
  );
}

/** "Learn More" style link with the original's trailing arrow. */
export function ArrowLink({ to, children, className = "mt-4 flex items-center" }: { to: string; children: ReactNode; className?: string }) {
  const cls = `ink-link font-semibold ${className}`;
  const body = (
    <>
      {children}
      <Icon name="arrow-right" className="w-4 h-4 ml-1" />
    </>
  );
  return to.startsWith("http") ? (
    <a href={to} className={cls} rel="noopener noreferrer" target="_blank">
      {body}
    </a>
  ) : (
    <Link to={to} className={cls} prefetch="intent">
      {body}
    </Link>
  );
}

/** The original "Pillars" card: icon in a circle, title, text and "Learn More". */
export function SummaryCard({ icon, title, to, linkLabel = "Learn More", children }: { icon: IconName; title: string; to: string; linkLabel?: string; children?: ReactNode }) {
  return (
    <div className="p-6 border border-gray-300 bg-white flex flex-col">
      <div className="flex items-center gap-4 mb-3">
        <IconBadge name={icon} />
        <h3 className="text-xl font-serif">{title}</h3>
      </div>
      <p className="text-gray-700 flex-grow">{children}</p>
      <ArrowLink to={to} className="mt-4 flex items-center self-start">
        {linkLabel}
        <span className="sr-only">: {title}</span>
      </ArrowLink>
    </div>
  );
}

/**
 * Columns that fill every row for n items: three when n divides by three, two when it divides by two, one for a
 * single item. Any other count uses two columns and the last item spans the row, so a grid never ends in a gap.
 */
export function tiling(n: number): string {
  if (n <= 1) return "grid-cols-1";
  if (n % 3 === 0) return "grid-cols-1 md:grid-cols-3";
  if (n % 2 === 0) return "grid-cols-1 md:grid-cols-2";
  return "grid-cols-1 md:grid-cols-2 md:[&>*:last-child]:col-span-2";
}

/** Grid classes for at most two columns: an odd last item spans the full row, so no row is left half empty. */
export function tiling2(n: number): string {
  if (n <= 1) return "grid-cols-1";
  return n % 2 === 0 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 md:[&>*:last-child]:col-span-2";
}

export function CardGrid({ children, count }: { children: ReactNode; count: number }) {
  return <div className={`grid ${tiling(count)} gap-6`}>{children}</div>;
}

/** The original wide feature card: a large icon circle beside the text and an "Explore" link. */
export function FeatureCard({ icon, to, linkLabel, children }: { icon: IconName; to: string; linkLabel: string; children: ReactNode }) {
  return (
    <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
      <div className="flex-shrink-0">
        <IconBadge name={icon} />
      </div>
      <div className="flex-grow">
        <p className="mt-3 text-gray-700">{children}</p>
        <ArrowLink to={to}>{linkLabel}</ArrowLink>
      </div>
    </div>
  );
}

/** The original service item: icon circle on the left, title and text on the right. */
export function ServiceItem({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <IconBadge name={icon} />
      <div>
        <h3 className="mb-1 font-serif text-[1.45rem]">{title}</h3>
        <p className="text-gray-700">{children}</p>
      </div>
    </div>
  );
}

/** The original principle column: centred icon circle, title and text. */
export function PrincipleCard({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <div className="text-center px-5 py-3 md:py-0">
      <IconBadge name={icon} className="mb-3" />
      <h3 className="mb-2 font-serif text-[1.35rem]">{title}</h3>
      <p className="text-gray-600">{children}</p>
    </div>
  );
}

/** Boxed, centred statement used for notices inside a page. */
export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="p-8 border border-gray-200 bg-gray-50/50 text-center">
      {title && <h3 className="mb-4 text-2xl">{title}</h3>}
      <div className="max-w-3xl mx-auto text-gray-800 space-y-4">{children}</div>
    </div>
  );
}

/** The original link list item with a chain icon. */
export function ListLink({ to, children }: { to: string; children: ReactNode }) {
  const cls = "ink-link inline-flex items-center font-semibold";
  const body = (
    <>
      {children}
      <Icon name="arrow-right" className="w-4 h-4 ml-1 flex-shrink-0" />
    </>
  );
  return (
    <li>
      {to.startsWith("http") ? (
        <a href={to} className={cls} rel="noopener noreferrer" target="_blank">
          {body}
        </a>
      ) : (
        <Link to={to} className={cls} prefetch="intent">
          {body}
        </Link>
      )}
    </li>
  );
}

/** Key and value rows, used for fact sheets and contact details. */
export function Facts({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl className="border-t border-gray-200">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-1 md:grid-cols-[20rem_1fr] gap-x-8 gap-y-1 py-3 border-b border-gray-200">
          <dt className="font-semibold text-gray-800">{label}</dt>
          <dd className="text-gray-700">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export type Column<T> = { header: string; cell: (row: T) => ReactNode; align?: "left" | "right"; mono?: boolean };

/** The original table: bold headers over a grey rule, hairline rows, monospace figures. */
export function DataTable<T>({ columns, rows, caption, rowKey }: { columns: Column<T>[]; rows: T[]; caption?: string; rowKey: (row: T) => string }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-base">
        {caption && <caption className="mb-2 text-left text-gray-600">{caption}</caption>}
        <thead className="border-b border-gray-300">
          <tr>
            {columns.map((c) => (
              <th key={c.header} scope="col" className={`font-bold p-3 ${c.align === "right" ? "text-right" : "text-left"}`}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-b border-gray-200">
              {columns.map((c) => (
                <td key={c.header} className={`p-3 align-top ${c.align === "right" ? "text-right" : "text-left"} ${c.mono ? "font-mono" : ""}`}>
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Small print under a table or section. */
export function Note({ children, align = "left" }: { children: ReactNode; align?: "left" | "right" }) {
  return <p className={`text-sm text-gray-500 ${align === "right" ? "text-right" : ""}`}>{children}</p>;
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="ink-link" prefetch="intent">
      {children}
    </Link>
  );
}

export function Mail({ box, children }: { box: string; children?: ReactNode }) {
  return (
    <a className="ink-link" href={`mailto:${box}`}>
      {children ?? box}
    </a>
  );
}

/** The original article card: byline, title, summary and "Read More". */
export function ArticleCard({ byline, title, summary, to }: { byline: ReactNode; title: string; summary: string; to: string }) {
  return (
    <div className="p-5 border border-gray-300 bg-white">
      <p className="text-xs uppercase text-gray-500">{byline}</p>
      <h3 className="mt-1 text-2xl font-serif">{title}</h3>
      <p className="mt-3 text-gray-700">{summary}</p>
      <ArrowLink to={to}>
        Read More<span className="sr-only">: {title}</span>
      </ArrowLink>
    </div>
  );
}
