import { Link } from "react-router";
import { FIRM } from "~/content/firm";
import { FOOTER_LINKS, SITE } from "~/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-rule-strong">
      <div className="mx-auto max-w-page px-4 py-10 text-center sm:px-6">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {FOOTER_LINKS.map((page) => (
              <li key={page.path}>
                <Link to={page.path} className="inline-flex min-h-8 items-center text-muted hover:text-ink hover:underline">
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-8 text-sm text-muted" suppressHydrationWarning>
          Copyright © {year} {FIRM.legalName ?? SITE.name}. All rights reserved.
        </p>
        <p className="mx-auto mt-3 max-w-read text-xs leading-relaxed text-faint">
          Investments in the securities market are subject to market risks. Read all the related documents carefully before investing.
          Registration details for each regulated entity are listed in <Link to="/legal/regulatory-disclosures" className="underline hover:text-ink">Regulatory Disclosures</Link>.
          Market quotes come from Twelve Data and may be delayed.
        </p>
      </div>
    </footer>
  );
}
