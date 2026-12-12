import type { ReactNode } from "react";
import { Link } from "react-router";

type Crumb = { label: string; to?: string };

/** Page title block: optional trail, a bold title over a hairline, and an optional lead paragraph. */
export function PageHeader({ title, lead, trail }: { title: string; lead?: ReactNode; trail?: Crumb[] }) {
  return (
    <header className="mb-10">
      {trail && trail.length > 0 && <Breadcrumbs trail={trail} />}
      <h1 className="border-b border-rule pb-3 text-[1.375rem] font-bold leading-tight tracking-[-0.015em] text-balance">
        {title}
      </h1>
      {lead && <p className="mt-5 text-lg leading-relaxed text-ink text-pretty">{lead}</p>}
    </header>
  );
}

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((c, i) => (
          <li key={`${c.label}-${i}`} className="flex items-center gap-x-2">
            {c.to ? (
              <Link to={c.to} className="hover:text-ink hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.label}
              </span>
            )}
            {i < trail.length - 1 && <span aria-hidden="true" className="text-faint">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A titled section with the site's hairline heading. */
export function Section({ title, id, children, aside }: { title: string; id?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section id={id} className="mt-14 first:mt-0" aria-labelledby={id ? `${id}-h` : undefined}>
      <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-rule pb-2">
        <h2 id={id ? `${id}-h` : undefined} className="text-[1.0625rem] font-bold leading-snug">
          {title}
        </h2>
        {aside && <div className="shrink-0 text-sm text-muted">{aside}</div>}
      </div>
      {children}
    </section>
  );
}

export type ListEntry = { to: string; title: string; summary?: ReactNode; meta?: ReactNode; external?: boolean };

/** Press-style index: a title link, a line of description, separated by hairlines. No cards. */
export function LinkList({ items, columns = 1 }: { items: ListEntry[]; columns?: 1 | 2 }) {
  return (
    <ul className={columns === 2 ? "grid gap-x-10 sm:grid-cols-2" : ""}>
      {items.map((item) => (
        <li key={item.to + item.title} className={`border-b border-rule py-4 first:pt-0 last:border-b-0 ${columns === 2 ? "sm:[&:nth-child(2)]:pt-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0" : ""}`}>
          {item.meta && <p className="mb-1 text-sm text-muted">{item.meta}</p>}
          {item.external ? (
            <a href={item.to} className="font-semibold text-accent hover:underline" rel="noopener noreferrer" target="_blank">
              {item.title}
            </a>
          ) : (
            <Link to={item.to} className="font-semibold text-accent hover:underline" prefetch="intent">
              {item.title}
            </Link>
          )}
          {item.summary && <p className="mt-1 leading-relaxed text-muted">{item.summary}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Key and value rows, used for fact sheets and contact details. */
export function Facts({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl className="divide-y divide-rule border-b border-rule">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr] sm:gap-6">
          <dt className="text-sm font-semibold text-muted">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export type Column<T> = { header: string; cell: (row: T) => ReactNode; align?: "left" | "right"; className?: string };

export function DataTable<T>({ columns, rows, caption, rowKey }: { columns: Column<T>[]; rows: T[]; caption?: string; rowKey: (row: T) => string }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[32rem] border-collapse text-[0.9375rem]">
        {caption && <caption className="mb-2 text-left text-sm text-muted">{caption}</caption>}
        <thead>
          <tr className="border-b border-ink/70">
            {columns.map((c) => (
              <th key={c.header} scope="col" className={`py-2 pr-4 font-semibold last:pr-0 ${c.align === "right" ? "text-right" : "text-left"} ${c.className ?? ""}`}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-b border-rule">
              {columns.map((c) => (
                <td key={c.header} className={`py-2.5 pr-4 align-top last:pr-0 ${c.align === "right" ? "text-right tabular-nums" : "text-left"} ${c.className ?? ""}`}>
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
export function Note({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-sm leading-relaxed text-muted">{children}</p>;
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="link" prefetch="intent">
      {children}
    </Link>
  );
}

export function Mail({ box, children }: { box: string; children?: ReactNode }) {
  return (
    <a className="link" href={`mailto:${box}`}>
      {children ?? box}
    </a>
  );
}

/** Two-column list of short titled points, used instead of icon cards. */
export function Points({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {items.map((it) => (
        <div key={it.title}>
          <dt className="font-semibold">{it.title}</dt>
          <dd className="mt-1 leading-relaxed text-muted">{it.text}</dd>
        </div>
      ))}
    </dl>
  );
}
