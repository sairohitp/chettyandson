import type { Doc } from "../doc";
import { companyDocs } from "./company";
import { educationDocs } from "./education";
import { investmentDocs } from "./investments";
import { legalDocs } from "./legal";
import { marketDocs } from "./markets";
import { referenceDocs } from "./reference";

/** Every plain content page, keyed by path. Rendered by routes/doc.tsx. */
export const DOCS: Record<string, Doc> = {
  ...companyDocs,
  ...investmentDocs,
  ...marketDocs,
  ...educationDocs,
  ...referenceDocs,
  ...legalDocs,
};
