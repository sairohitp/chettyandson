import { Fragment, useId, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { INLINE_LINK, type Block, type Doc } from "~/content/doc";
import { pageByPath } from "~/lib/site";
import { iconForPage, iconForTitle } from "./iconFor";
import { CardGrid, DataTable, Facts, ListLink, Note, ServiceItem, SubSection, SummaryCard } from "./ui";

/** Renders text with [label](href) links. */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    const [whole, label, href] = m;
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(
      href.startsWith("/") ? (
        <Link key={at} to={href} className="text-blue-900 hover:underline" prefetch="intent">
          {label}
        </Link>
      ) : (
        <a key={at} href={href} className="text-blue-900 hover:underline" {...(href.startsWith("http") ? { rel: "noopener noreferrer", target: "_blank" } : {})}>
          {label}
        </a>
      ),
    );
    last = at + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Cards for a list of pages, as in the original "Pillars" grid. */
export function PageCards({ paths }: { paths: string[] }) {
  return (
    <CardGrid>
      {paths.map((path) => {
        const page = pageByPath(path);
        const title = page?.title ?? path;
        return (
          <SummaryCard key={path} icon={iconForPage(path, title)} title={title} to={path}>
            {page?.summary}
          </SummaryCard>
        );
      })}
    </CardGrid>
  );
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") {
    return (
      <p className="text-gray-800">
        <Inline text={block} />
      </p>
    );
  }
  if ("list" in block) {
    return (
      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        {block.list.map((t) => (
          <li key={t}>
            <Inline text={t} />
          </li>
        ))}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
        {block.steps.map((t) => (
          <li key={t} className="pl-1">
            <Inline text={t} />
          </li>
        ))}
      </ol>
    );
  }
  if ("points" in block) {
    return (
      <div className={`grid grid-cols-1 ${block.points.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"} gap-8`}>
        {block.points.map((p) => (
          <ServiceItem key={p.title} icon={iconForTitle(p.title)} title={p.title}>
            <Inline text={p.text} />
          </ServiceItem>
        ))}
      </div>
    );
  }
  if ("facts" in block) return <Facts rows={block.facts.map(([k, v]) => [k, <Inline key={k} text={v} />])} />;
  if ("pages" in block) return <PageCards paths={block.pages} />;
  if ("links" in block) {
    return (
      <ul className="space-y-4">
        {block.links.map((l) => (
          <li key={l.href} className="pb-4 border-b border-gray-200 last:border-b-0">
            <ul>
              <ListLink to={l.href}>{l.title}</ListLink>
            </ul>
            {l.text && <p className="text-gray-700 mt-1">{l.text}</p>}
          </li>
        ))}
      </ul>
    );
  }
  if ("table" in block) {
    const { head, rows, numeric = [], caption } = block.table;
    return (
      <DataTable
        caption={caption}
        rows={rows.map((cells, i) => ({ cells, i }))}
        rowKey={(r) => String(r.i)}
        columns={head.map((h, c) => ({
          header: h,
          align: numeric.includes(c) ? ("right" as const) : ("left" as const),
          mono: numeric.includes(c),
          cell: (r: { cells: string[] }) => <Inline text={r.cells[c] ?? ""} />,
        }))}
      />
    );
  }
  if ("note" in block) {
    return (
      <Note>
        <Inline text={block.note} />
      </Note>
    );
  }
  if ("widget" in block) return <GrowthCalculator />;
  return null;
}

/** A page's sections, each under the original's ruled sub-heading, then related pages as cards. */
export function DocBody({ doc }: { doc: Doc }) {
  return (
    <>
      {doc.sections.map((s) => (
        <SubSection key={s.title} title={s.title} id={slug(s.title)}>
          <div className="space-y-6">
            {s.blocks.map((b, i) => (
              <Fragment key={i}>
                <BlockView block={b} />
              </Fragment>
            ))}
          </div>
        </SubSection>
      ))}
      {doc.related && doc.related.length > 0 && (
        <SubSection title="Related Pages" id="related">
          <PageCards paths={doc.related} />
        </SubSection>
      )}
    </>
  );
}

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Future value of a lump sum and a monthly contribution at a constant annual rate, compounded monthly. */
export function futureValue(initial: number, monthly: number, annualRatePct: number, years: number) {
  const n = Math.round(years * 12);
  const r = annualRatePct / 100 / 12;
  if (r === 0) return initial + monthly * n;
  const g = (1 + r) ** n;
  return initial * g + monthly * ((g - 1) / r);
}

function GrowthCalculator() {
  const id = useId();
  const [v, setV] = useState({ initial: 10000, monthly: 500, rate: 6, years: 10 });
  const fv = futureValue(v.initial, v.monthly, v.rate, v.years);
  const paidIn = v.initial + v.monthly * Math.round(v.years * 12);
  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  const field = (key: keyof typeof v, label: string, step: number, max: number) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="block text-base font-semibold mb-2">
        {label}
      </label>
      <input
        id={`${id}-${key}`}
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        step={step}
        value={v[key]}
        onChange={(e) => {
          const n = Number(e.target.value);
          setV((s) => ({ ...s, [key]: Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0 }));
        }}
        className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-900"
      />
    </div>
  );
  return (
    <div className="p-6 border border-gray-200 bg-gray-50/50">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {field("initial", "Initial amount", 1000, 1e9)}
        {field("monthly", "Monthly addition", 100, 1e7)}
        {field("rate", "Annual return, %", 0.5, 30)}
        {field("years", "Years", 1, 60)}
      </div>
      <p className="mt-6 text-xl" aria-live="polite">
        Ending value <strong className="font-mono">{fmt(fv)}</strong>
        <span className="text-gray-600">, of which {fmt(paidIn)} paid in and {fmt(fv - paidIn)} growth.</span>
      </p>
      <div className="mt-4">
        <Note>Assumes a constant return compounded monthly, with additions at the end of each month and no fees or taxes. Real returns vary from year to year and can be negative.</Note>
      </div>
    </div>
  );
}
