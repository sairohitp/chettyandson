import { Fragment, useId, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { INLINE_LINK, type Block, type Doc } from "~/content/doc";
import { pageByPath } from "~/lib/site";
import { DataTable, Facts, LinkList, Note, Points, Section } from "./ui";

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
        <Link key={at} to={href} className="link" prefetch="intent">
          {label}
        </Link>
      ) : (
        <a key={at} href={href} className="link" {...(href.startsWith("http") ? { rel: "noopener noreferrer", target: "_blank" } : {})}>
          {label}
        </a>
      ),
    );
    last = at + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") {
    return (
      <p className="leading-relaxed text-pretty">
        <Inline text={block} />
      </p>
    );
  }
  if ("list" in block) {
    return (
      <ul className="list-disc space-y-2 pl-5 marker:text-faint">
        {block.list.map((t) => (
          <li key={t} className="leading-relaxed">
            <Inline text={t} />
          </li>
        ))}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="list-decimal space-y-2 pl-5 marker:text-muted">
        {block.steps.map((t) => (
          <li key={t} className="pl-1 leading-relaxed">
            <Inline text={t} />
          </li>
        ))}
      </ol>
    );
  }
  if ("points" in block) return <Points items={block.points.map((p) => ({ title: p.title, text: <Inline text={p.text} /> }))} />;
  if ("facts" in block) return <Facts rows={block.facts.map(([k, v]) => [k, <Inline key={k} text={v} />])} />;
  if ("pages" in block) {
    return (
      <LinkList
        columns={block.pages.length > 3 ? 2 : 1}
        items={block.pages.map((path) => {
          const page = pageByPath(path);
          return { to: path, title: page?.title ?? path, summary: page?.summary };
        })}
      />
    );
  }
  if ("links" in block) {
    return <LinkList items={block.links.map((l) => ({ to: l.href, title: l.title, summary: l.text, external: l.href.startsWith("http") }))} />;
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

export function DocBody({ doc }: { doc: Doc }) {
  return (
    <>
      {doc.sections.map((s) => (
        <Section key={s.title} title={s.title} id={slug(s.title)}>
          <div className="space-y-5">
            {s.blocks.map((b, i) => (
              <Fragment key={i}>
                <BlockView block={b} />
              </Fragment>
            ))}
          </div>
        </Section>
      ))}
      {doc.related && doc.related.length > 0 && (
        <Section title="Related pages" id="related">
          <BlockView block={{ pages: doc.related }} />
        </Section>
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
    <label htmlFor={`${id}-${key}`} className="block">
      <span className="text-sm font-semibold text-muted">{label}</span>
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
        className="figures mt-1 block min-h-11 w-full border border-rule-strong bg-white px-3 text-base"
      />
    </label>
  );
  return (
    <div className="border border-rule p-5">
      <div className="grid gap-4 sm:grid-cols-4">
        {field("initial", "Initial amount", 1000, 1e9)}
        {field("monthly", "Monthly addition", 100, 1e7)}
        {field("rate", "Annual return, %", 0.5, 30)}
        {field("years", "Years", 1, 60)}
      </div>
      <p className="mt-5 text-lg" aria-live="polite">
        Ending value <strong className="figures">{fmt(fv)}</strong>
        <span className="text-muted">, of which {fmt(paidIn)} paid in and {fmt(fv - paidIn)} growth.</span>
      </p>
      <Note>Assumes a constant return compounded monthly, with additions at the end of each month and no fees or taxes. Real returns vary from year to year and can be negative.</Note>
    </div>
  );
}
