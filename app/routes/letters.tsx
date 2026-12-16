import { Link } from "react-router";
import { PageHeader } from "~/components/ui";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import { useEffect, useState } from "react";
import type { Route } from "./+types/letters";

export const meta = () => pageMeta(PAGES.letters);

export function loader() {
  return { year: new Date().getUTCFullYear() };
}

/** Until each letter is published here, its link opens the contact form to request a copy. */
const REQUEST = `${PAGES.contact.path}?topic=general#message`;

export default function Letters({ loaderData }: Route.ComponentProps) {
  // The build's year first, so hydration matches; then the browser's, so the static copy stays current.
  const [year, setYear] = useState(loaderData.year);
  useEffect(() => setYear(new Date().getUTCFullYear()), []);
  const years = Array.from({ length: 5 }, (_, i) => year - i);

  return (
    <PageHeader title={PAGES.letters.title} trail={trailFor(PAGES.letters.path, PAGES.letters.title)}>
      <p>
        For over five decades, our firm has operated on a simple principle: prudent management of capital with a focus on long-term value. We are not traders; we are owners of
        businesses. When you invest with us, you become a partner in a collection of carefully selected enterprises that we believe have durable competitive advantages and competent,
        honest management.
      </p>
      <p>
        Our structure as a family-managed trust affords us a unique advantage: we can think in terms of generations, not quarters. This long-term perspective allows us to weather economic
        storms and ignore the market's often irrational mood swings. We measure our success not by quarterly earnings reports, but by the steady accumulation of intrinsic value over many
        years.
      </p>
      <p className="pt-4 mb-10">
        Sincerely,
        <br />
        <span className="font-bold">A. Chetty</span>
        <br />
        Chairman
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-4 pt-8 border-t border-gray-200">
        {years.map((y) => (
          <div key={y} className="flex flex-col space-y-2">
            <h3 suppressHydrationWarning>{y}</h3>
            <Link to={REQUEST} className="text-blue-900 hover:underline" suppressHydrationWarning>
              {y} Chairman Letter
            </Link>
          </div>
        ))}
        <div className="flex flex-col space-y-2">
          <h3>Special</h3>
          <Link to={REQUEST} className="text-blue-900 hover:underline">
            Gift Pledge Letters
          </Link>
          <Link to={REQUEST} className="text-blue-900 hover:underline">
            Commemorative Book
          </Link>
        </div>
      </div>
    </PageHeader>
  );
}
