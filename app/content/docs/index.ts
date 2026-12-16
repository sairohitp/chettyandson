import type { Doc } from "../doc";
import { businessDocs } from "./business";
import { firmDocs } from "./firm";
import { legalDocs } from "./legal";
import { platformDocs } from "./platforms";
import { wealthDocs } from "./wealth";
import { holdingDocs } from "./holdings";
import { restoredDocs } from "./restored";
import { ENRICH } from "./enrich";

/** The pages as written, before enrichment. */
const BASE: Record<string, Doc> = {
  ...businessDocs,
  ...wealthDocs,
  ...platformDocs,
  ...firmDocs,
  ...legalDocs,
  ...holdingDocs,
  // Last, so the restored original pages replace any shorter page at the same path.
  ...restoredDocs,
};

/** Every plain content page, keyed by path, with the further sections from enrich.ts appended. Rendered by routes/doc.tsx. */
export const DOCS: Record<string, Doc> = Object.fromEntries(
  Object.entries(BASE).map(([path, doc]) => [path, ENRICH[path] ? { ...doc, sections: [...doc.sections, ...ENRICH[path]] } : doc]),
);
