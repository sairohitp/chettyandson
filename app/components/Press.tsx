import type { ReactNode } from "react";
import { Link } from "react-router";

/** The C&S Press, as in the original design: the home page's three cards and the publications page's sections. */

/** Home page card: a small visual, the title and one line. */
export function PublicationCard({ title, subtitle, visual }: { title: string; subtitle: string; visual: ReactNode }) {
  return (
    <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col items-center text-center h-full">
      <div className="w-full h-32 flex items-center justify-center mb-4" aria-hidden="true">
        {visual}
      </div>
      <h3 className="text-xl">{title}</h3>
      <p className="text-gray-600 flex-grow mt-2">{subtitle}</p>
    </div>
  );
}

export const QuarterlyThumb = () => (
  <div className="w-24 h-32 bg-gray-800 text-white p-2 flex flex-col justify-between">
    <p className="text-xs">Q.R.</p>
    <p className="text-2xl font-bold">C&S</p>
  </div>
);

export const LedgerThumb = () => (
  <div className="w-32 h-24 bg-white border border-gray-300 p-2">
    <p className="text-xl font-serif border-b-2 border-black pb-1">TGL</p>
  </div>
);

export const CompendiumThumb = () => (
  <div className="h-24 flex items-end gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="h-full w-4 bg-gray-800"></div>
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
          className="inline-block mt-6 bg-blue-900 text-white font-semibold px-6 py-3 hover:bg-black transition-colors duration-200 text-lg"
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

const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export const EncyclopediaVisual = () => (
  <div className="w-full max-w-lg h-64 flex items-end justify-center gap-1">
    {NUMERALS.map((n, i) => (
      <div key={n} className="h-full w-14 bg-gray-800 shadow flex flex-col justify-between items-center py-4">
        <div style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", letterSpacing: "0.1em" }} className="text-white font-bold whitespace-nowrap text-xs">
          VOL. {i + 1}
        </div>
        <span className="text-yellow-400 font-bold text-center text-sm">{n}</span>
      </div>
    ))}
  </div>
);
