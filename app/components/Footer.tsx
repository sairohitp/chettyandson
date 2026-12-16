import { Link } from "react-router";
import { FIRM } from "~/content/firm";
import { FOOTER_LINKS, SITE } from "~/lib/site";

/** The original footer: centred links, then the copyright line. */
export function Footer() {
  const year = new Date().getFullYear();
  const span = FIRM.founded && FIRM.founded < year ? `${FIRM.founded} - ${year}` : `${year}`;
  return (
    <footer className="w-full text-center border-t-[3px] border-double border-gray-800 mt-10 guilloche">
      <div className="max-w-body mx-auto px-6 py-8">
        <div className="flex flex-col items-center mb-6">
          <img src={`${import.meta.env.BASE_URL}emblem.webp`} alt={`${SITE.name} emblem`} width={96} height={96} loading="lazy" className="w-[9.6rem] h-[9.6rem] border border-gray-800 p-0.5 bg-white" />
          <p className="engraved text-[1.1rem] text-gray-900 mt-3">{SITE.name}</p>
        </div>
        <nav aria-label="Footer" className="mb-6 flex justify-center items-center flex-wrap gap-x-2 gap-y-2">
          {FOOTER_LINKS.map((page) => (
            <Link key={page.path} to={page.path} className="px-3 py-1 text-base text-gray-600 hover:text-black hover:underline transition-colors duration-200">
              {page.title}
            </Link>
          ))}
        </nav>
        <div className="text-gray-500">
          <p className="text-base" suppressHydrationWarning>
            Copyright © {span} {FIRM.legalName ?? SITE.name}. All Rights Reserved.
          </p>
          <p className="text-base mt-2">Investments in securities market are subject to market risks. Read all the related documents carefully before investing.</p>
        </div>
      </div>
    </footer>
  );
}
