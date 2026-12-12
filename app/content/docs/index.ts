import type { Doc } from "../doc";
import { businessDocs } from "./business";
import { firmDocs } from "./firm";
import { legalDocs } from "./legal";
import { platformDocs } from "./platforms";
import { wealthDocs } from "./wealth";

/** Every plain content page, keyed by path. Rendered by routes/doc.tsx. */
export const DOCS: Record<string, Doc> = {
  ...businessDocs,
  ...wealthDocs,
  ...platformDocs,
  ...firmDocs,
  ...legalDocs,
};
