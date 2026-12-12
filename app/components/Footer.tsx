import { Link } from "react-router";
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
        <p className="mt-8 text-sm text-muted">
          Copyright © {SITE.founded}–{year} {SITE.legalName} All rights reserved.
        </p>
        <p className="mx-auto mt-3 max-w-read text-xs leading-relaxed text-faint">
          {SITE.name} is a fictional company. This website is a design and engineering demonstration: names, people, figures,
          filings and documents are illustrative, and nothing here is an offer of any financial product. Market quotes, where
          shown, are real and come from Twelve Data.
        </p>
      </div>
    </footer>
  );
}
