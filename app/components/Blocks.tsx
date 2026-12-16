import { Fragment, useEffect, useId, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { INLINE_LINK, type Block, type Doc } from "~/content/doc";
import { email, FIRM, LOCATIONS, teamFor } from "~/content/firm";
import { CITIES, localClock } from "~/lib/markets";
import { PAGES, pageByPath } from "~/lib/site";
import { iconForPage, iconForTitle } from "./iconFor";
import type { IconName } from "./icons";
import { Icon } from "./icons";
import { CardGrid, DataTable, Facts, IconBadge, ListLink, Note, ServiceItem, SubSection, SummaryCard, tiling, tiling2 } from "./ui";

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
        <Link key={at} to={href} className="ink-link" prefetch="intent">
          {label}
        </Link>
      ) : (
        <a key={at} href={href} className="ink-link" {...(href.startsWith("http") ? { rel: "noopener noreferrer", target: "_blank" } : {})}>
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
    <CardGrid count={paths.length}>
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
      <div className={`grid ${tiling2(block.points.length)} gap-8`}>
        {block.points.map((p) => (
          <ServiceItem key={p.title} icon={(p.icon as IconName | undefined) ?? iconForTitle(p.title)} title={p.title}>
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
  if ("contacts" in block) {
    return (
      <div className={`grid ${tiling2(block.contacts.length)} gap-4`}>
        {block.contacts.map((c) => (
          <ContactCard key={c.box} title={c.title} box={c.box}>
            <Inline text={c.text} />
          </ContactCard>
        ))}
      </div>
    );
  }
  if ("faq" in block) {
    return (
      <div className="border-t border-gray-900">
        {block.faq.map((f) => (
          <details key={f.q} className="group border-b border-gray-300">
            <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none font-semibold text-gray-900">
              {f.q}
              <Icon name="chevron-down" className="w-5 h-5 flex-shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-4 text-gray-700 leading-relaxed">
              <Inline text={f.a} />
            </p>
          </details>
        ))}
      </div>
    );
  }
  if ("docs" in block) {
    return (
      <ul className="border-t border-gray-900">
        {block.docs.map((d) => (
          <li key={d.title} className="flex items-center justify-between gap-4 py-3 border-b border-gray-300">
            <span>
              <span className="font-semibold text-gray-900">{d.title}</span>
              {d.meta && <span className="block text-sm text-gray-500">{d.meta}</span>}
            </span>
            <Link to={`${PAGES.contact.path}?topic=general#message`} className="ink-link text-sm whitespace-nowrap">
              Request a copy
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  if ("quote" in block) {
    return (
      <figure className="cert guilloche px-8 py-6">
        <blockquote className="font-serif italic text-[1.6rem] leading-snug text-gray-900">&ldquo;{block.quote}&rdquo;</blockquote>
        {block.by && <figcaption className="mt-3 engraved text-[1rem]">{block.by}</figcaption>}
      </figure>
    );
  }
  if ("stats" in block) {
    return (
      <dl className={`cert grid ${tiling(block.stats.length)} md:divide-x divide-gray-300`}>
        {block.stats.map(([v, l]) => (
          <div key={l} className="px-5 py-4 text-center">
            <dt className="sr-only">{l}</dt>
            <dd className="font-serif text-[2.6rem] leading-none text-gray-900">{v}</dd>
            <dd className="mt-2 text-sm text-gray-600">{l}</dd>
          </div>
        ))}
      </dl>
    );
  }
  if ("widget" in block) {
    if (block.widget === "loan-calculator") return <LoanCalculator />;
    if (block.widget === "office-directory") return <OfficeDirectory />;
    return <GrowthCalculator />;
  }
  return null;
}

/** A team's mailbox, with the icon badge used across the site. */
export function ContactCard({ title, box, children }: { title: string; box: string; children?: ReactNode }) {
  const address = email(box);
  return (
    <div className="flex items-start gap-4 p-4 border border-gray-300 bg-white">
      <IconBadge name="mail" />
      <div className="min-w-0">
        <h4 className="font-serif text-[1.4rem] text-gray-900">{title}</h4>
        {children && <p className="text-gray-700 text-base mt-1">{children}</p>}
        {address ? (
          <a href={`mailto:${address}`} className="ink-link font-semibold break-all mt-1 inline-block">
            {address}
          </a>
        ) : (
          <Link to={`${PAGES.contact.path}#message`} className="ink-link font-semibold mt-1 inline-block">
            Write to us
          </Link>
        )}
      </div>
    </div>
  );
}

/** Every location with its local time, address and mailbox. */
export function OfficeDirectory() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {LOCATIONS.map((l) => {
        const city = CITIES.find((c) => c.name === l.city);
        const box = FIRM.officeBoxes[l.city];
        const address = box ? email(box) : null;
        return (
          <div key={l.city} className="p-4 border border-gray-300 bg-white">
            <div className="flex items-baseline justify-between gap-2 pb-2 mb-2 border-b border-gray-900">
              <h4 className="font-serif text-[1.5rem]">
                {l.city}
                <span className="ml-2 text-sm font-sans font-normal text-gray-600">{l.kind}</span>
              </h4>
              {city && (
                <time className="font-mono text-base" suppressHydrationWarning>
                  {now === null ? "--:--" : localClock(new Date(now), city.timeZone).time.slice(0, 5)}
                </time>
              )}
            </div>
            <p className="text-gray-700 text-base">{l.role}</p>
            {FIRM.addresses[l.city] && <p className="mt-2 text-base text-gray-900">{FIRM.addresses[l.city]}</p>}
            {address && (
              <a href={`mailto:${address}`} className="ink-link text-base mt-1 inline-block">
                {address}
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** A page's sections in the main column, with a sidebar holding its contents, contact card and related pages. */
export function DocBody({ doc, path }: { doc: Doc; path: string }) {
  const team = doc.contact ?? teamFor(path);
  const related = (doc.related ?? []).map((p) => pageByPath(p)).filter((p) => p !== undefined);
  return (
    <div className="md:grid md:grid-cols-[minmax(0,1fr)_23rem] md:gap-10 items-start">
      <div className="space-y-10 min-w-0">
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
      </div>
      <aside className="mt-10 md:mt-0 md:sticky md:top-6 space-y-5" aria-label="About this page">
        {doc.sections.length > 1 && (
          <SideBox title="On this page">
            <ol className="space-y-1.5 text-base">
              {doc.sections.map((s) => (
                <li key={s.title}>
                  <a href={`#${slug(s.title)}`} className="hover:underline text-gray-800">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </SideBox>
        )}
        <SideBox title="Speak with us">
          <p className="text-base text-gray-900 font-semibold">{team.team}</p>
          {"purpose" in team && <p className="text-base text-gray-600 mt-1">{team.purpose}</p>}
          {"text" in team && team.text && <p className="text-base text-gray-600 mt-1">{team.text}</p>}
          {email(team.box) && (
            <a href={`mailto:${email(team.box)}`} className="ink-link font-semibold text-base break-all mt-2 inline-block">
              {email(team.box)}
            </a>
          )}
          <Link to={`${PAGES.contact.path}#message`} className="mt-3 flex items-center justify-center gap-2 bg-black text-white font-semibold px-4 py-2.5 hover:bg-gray-700 text-base">
            Send a message
          </Link>
        </SideBox>
        {related.length > 0 && (
          <SideBox title="Related">
            <ul className="space-y-2.5">
              {related.map((p) => (
                <ListLink key={p.path} to={p.path}>
                  {p.title}
                </ListLink>
              ))}
            </ul>
          </SideBox>
        )}
        <SideBox title="Protect yourself">
          <p className="text-base text-gray-700">
            We never ask for passwords, OTPs or payments to personal accounts. <Link to={PAGES.security.path} className="ink-link">Report a suspicious message</Link>.
          </p>
        </SideBox>
      </aside>
    </div>
  );
}

function SideBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cert">
      <h2 className="guilloche border-b border-gray-900 px-4 py-2 engraved text-[1.05rem]">{title}</h2>
      <div className="p-4">{children}</div>
    </section>
  );
}

/** Monthly instalment on a loan repaid in equal instalments (EMI), interest compounded monthly. */
export function instalment(principal: number, annualRatePct: number, years: number) {
  const n = Math.round(years * 12);
  if (n <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  if (r === 0) return principal / n;
  const g = (1 + r) ** n;
  return (principal * r * g) / (g - 1);
}

function LoanCalculator() {
  const id = useId();
  const [v, setV] = useState({ amount: 5000000, rate: 9, years: 15 });
  const emi = instalment(v.amount, v.rate, v.years);
  const total = emi * Math.round(v.years * 12);
  const fmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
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
        className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm font-mono focus:outline-none focus:ring-2 focus:ring-black"
      />
    </div>
  );
  return (
    <div className="cert p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {field("amount", "Loan amount", 100000, 1e11)}
        {field("rate", "Annual interest rate, %", 0.25, 30)}
        {field("years", "Term in years", 1, 30)}
      </div>
      <p className="mt-6 text-xl" aria-live="polite">
        Monthly instalment <strong className="font-mono">{fmt(emi)}</strong>
        <span className="text-gray-600">, {fmt(total)} repaid in all, of which {fmt(total - v.amount)} interest.</span>
      </p>
      <div className="mt-4">
        <Note>An illustration only, at a fixed rate with equal monthly instalments and no fees. The rate and terms of any loan are set in its sanction letter.</Note>
      </div>
    </div>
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
        className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm font-mono focus:outline-none focus:ring-2 focus:ring-black"
      />
    </div>
  );
  return (
    <div className="cert p-6">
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
