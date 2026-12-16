import type { ReactNode } from "react";
import { Link } from "react-router";

/** The C&S Press, as in the original design: the home page's three cards and the publications page's sections. */

const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Home page card: the publication's visual, the title and one line. */
export function PublicationCard({ title, subtitle, visual }: { title: string; subtitle: string; visual: ReactNode }) {
  return (
    <div className="cert guilloche p-5 flex flex-col items-center text-center h-full">
      <div className="w-full h-[19rem] flex items-center justify-center mb-4" aria-hidden="true">
        {visual}
      </div>
      <h3 className="text-xl font-serif">{title}</h3>
      <p className="text-gray-600 flex-grow mt-2">{subtitle}</p>
    </div>
  );
}

export const QuarterlyThumb = () => (
  <div className="w-[13rem] h-[18.4rem] bg-gray-900 text-white p-3 flex flex-col justify-between shadow-md">
    <div>
      <p className="text-[0.9rem] text-gray-400">The C&S Press</p>
      <p className="font-serif text-[1.7rem] leading-tight border-b border-gray-500 pb-1 mt-1">The Quarterly Review</p>
    </div>
    <p className="text-[0.9rem] text-gray-300">VOL. I</p>
  </div>
);

export const LedgerThumb = () => (
  <div className="w-[13rem] h-[18.4rem] bg-white border border-gray-300 p-3 shadow-md text-left">
    <p className="font-serif text-[1.8rem] leading-none border-b-[3px] border-double border-black pb-1">The Global Ledger</p>
    <div className="mt-2 grid grid-cols-3 gap-1.5">
      <div className="col-span-2 space-y-1">
        <div className="h-2 bg-gray-800 w-full"></div>
        <div className="h-1 bg-gray-300 w-full"></div>
        <div className="h-1 bg-gray-300 w-5/6"></div>
        <div className="h-1 bg-gray-300 w-full"></div>
        <div className="h-1 bg-gray-300 w-4/6"></div>
      </div>
      <div className="bg-gray-200 h-12"></div>
    </div>
    <div className="mt-2 space-y-1">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="h-1 bg-gray-200" style={{ width: `${70 + ((i * 13) % 30)}%` }}></div>
      ))}
    </div>
  </div>
);

export const CompendiumThumb = () => (
  <div className="h-[18.4rem] flex items-end gap-[0.2rem]">
    {NUMERALS.map((n) => (
      <div key={n} className="h-full w-[1.8rem] bg-gray-900 shadow flex flex-col items-center justify-between py-2">
        <span className="block w-4 border-t border-gray-500"></span>
        <span className="text-white text-[0.85rem] font-bold">{n}</span>
      </div>
    ))}
  </div>
);

/** Publications page section: visual on one side, text and call to action on the other. */
export function PublicationSection({
  title,
  subtitle,
  visual,
  cta,
  imagePosition = "left",
  children,
}: {
  title: string;
  subtitle: string;
  visual: ReactNode;
  cta: { label: string; to: string };
  imagePosition?: "left" | "right";
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col md:flex-row items-center gap-16 ${imagePosition === "right" ? "md:flex-row-reverse" : ""}`}>
      <div className="w-full md:w-1/2 flex items-center justify-center" aria-hidden="true">
        {visual}
      </div>
      <div className="w-full md:w-1/2">
        <h3 className="text-3xl">{title}</h3>
        <p className="text-lg text-gray-500 mb-6">{subtitle}</p>
        <p className="text-lg text-gray-800 leading-relaxed">{children}</p>
        <Link
          to={cta.to}
          className="inline-block mt-6 bg-black text-white font-semibold px-6 py-3 hover:bg-gray-700 transition-colors duration-200 text-lg"
        >
          {cta.label}
        </Link>
      </div>
    </div>
  );
}

export const MagazineVisual = () => (
  <div className="w-full max-w-sm aspect-[0.707] bg-gray-800 text-white rounded-md shadow-md p-8 flex flex-col justify-between">
    <div>
      <p className="text-sm text-gray-400">The C&S Press</p>
      <p className="text-4xl font-bold border-b-2 border-gray-500 pb-2 mt-2">The Quarterly Review</p>
    </div>
    <div>
      <p className="text-lg">Q3 2024</p>
      <p className="text-sm text-gray-400">VOL. I, NO. III</p>
    </div>
  </div>
);

export const NewspaperVisual = () => (
  <div className="w-full max-w-sm aspect-[0.707] bg-white border border-gray-200 rounded-md shadow-md p-6">
    <p className="text-5xl font-serif border-b-4 border-black pb-2">The Global Ledger</p>
    <div className="mt-4 grid grid-cols-3 gap-4">
      <div className="col-span-2">
        <p className="font-bold text-lg">Central Banks Signal Policy Divergence</p>
        <p className="text-xs mt-1">Global markets brace for impact as the Federal Reserve and ECB hint at different paths for interest rates...</p>
      </div>
      <div className="bg-gray-200 h-24"></div>
    </div>
    <div className="mt-4 h-8 bg-gray-100"></div>
    <div className="mt-2 h-16 bg-gray-100"></div>
  </div>
);

export const EncyclopediaVisual = () => (
  <div className="w-full max-w-lg h-64 flex items-end justify-center gap-1">
    {NUMERALS.map((n, i) => (
      <div key={n} className="h-full w-14 bg-gray-800 shadow flex flex-col justify-between items-center py-4">
        <div style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }} className="text-white font-bold whitespace-nowrap text-xs">
          VOL. {i + 1}
        </div>
        <span className="text-white font-bold text-center text-sm">{n}</span>
      </div>
    ))}
  </div>
);
