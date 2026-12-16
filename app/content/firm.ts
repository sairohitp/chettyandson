/**
 * Facts only the firm can confirm. Pages show nothing from here that is still null or empty, so the site never
 * displays a name, number or address that has not been supplied. `npm run check:launch` lists what is missing.
 */

export type Registration = { entity: string; regulator: string; category: string; number: string };
export type Person = { name: string; role: string; bio?: string };
export type Officer = { name: string; email: string };
/**
 * A trading-day schedule in one time zone. When open is later than close, each day's session opens the evening before:
 * open 21:00 and close 20:00 means Sunday 21:00 to Monday 20:00, and so on to Friday 20:00.
 */
export type OfficeHours = { timeZone: string; open: string; close: string };

export const FIRM = {
  /** As registered with the Registrar of Companies, e.g. "Chetty & Son Private Limited". */
  legalName: null as string | null,
  /** Year the firm was founded, shown under the wordmark as EST. MCMLXX and in the footer's copyright line. */
  founded: 1970 as number | null,
  /** Corporate Identity Number. */
  cin: null as string | null,
  registeredOffice: null as string | null,
  /** Domain for published email addresses. Until it is set, pages point to the contact form instead. */
  emailDomain: null as string | null,
  /** One row per regulated entity and activity, exactly as on the regulator's certificate. */
  registrations: [] as Registration[],
  leadership: [{ name: "A. Chetty", role: "Chairman" }] as Person[],
  grievanceOfficer: null as Officer | null,
  complianceOfficer: null as Officer | null,
  /** Street and district for each location, keyed by city name. */
  addresses: {} as Record<string, string>,
  /**
   * The firm works to the US 23/5 trading day that Nasdaq and NYSE Arca began on 6 December 2026: 21:00 New York time
   * on Sunday to 20:00 on Friday, with a one-hour pause from 20:00 to 21:00 on Monday to Thursday. The home page's
   * Global Operations cards show these hours converted to each city's local time.
   */
  officeHours: { timeZone: "America/New_York", open: "21:00", close: "20:00" } as OfficeHours | null,
};

export const email = (box: string): string | null => (FIRM.emailDomain ? `${box}@${FIRM.emailDomain}` : null);

export type Location = { city: string; country: string; kind: "Headquarters" | "Regional hub" | "International"; role: string };

export const LOCATIONS: Location[] = [
  { city: "Mumbai", country: "India", kind: "Headquarters", role: "Home of the firm's leadership and of each of its businesses." },
  { city: "Bengaluru", country: "India", kind: "Regional hub", role: "Coverage of companies, founders and families in South India." },
  { city: "Delhi", country: "India", kind: "Regional hub", role: "Coverage of companies, public-sector enterprises and families in North India." },
  { city: "New York", country: "United States", kind: "International", role: "Connection to US investors, and to listings and trading on the New York Stock Exchange." },
  { city: "London", country: "United Kingdom", kind: "International", role: "Connection to European investors and cross-border transactions." },
  { city: "Dubai", country: "United Arab Emirates", kind: "International", role: "Connection to Gulf investors and the Indian community in the region." },
  { city: "Singapore", country: "Singapore", kind: "International", role: "Connection to South-East Asian investors and markets." },
  { city: "Sydney", country: "Australia", kind: "International", role: "Connection to Australian investors and markets." },
];

/** Teams a visitor can write to. The contact form's topics use the same values. */
export const TEAMS = [
  { value: "investment-banking", team: "Investment banking", purpose: "Mergers, acquisitions and capital raising.", box: "ib" },
  { value: "markets", team: "Global markets", purpose: "Institutional sales, trading, broking and prime services.", box: "markets" },
  { value: "wealth", team: "Wealth management", purpose: "Private wealth, private banking and family office services.", box: "wealth" },
  { value: "private-markets", team: "Private markets", purpose: "Fund investors, and companies seeking capital.", box: "privatemarkets" },
  { value: "banking", team: "Banking", purpose: "Consumer, commercial and transaction banking, and securities services.", box: "banking" },
  { value: "advisory", team: "Strategy and advisory", purpose: "Strategy, transformation and the Chetty & Son Institute.", box: "advisory" },
  { value: "platforms", team: "Platforms", purpose: "Access to C&S Terminal, C&S Markets and our other platforms.", box: "platforms" },
  { value: "media", team: "Media", purpose: "Journalists and press requests.", box: "media" },
  { value: "careers", team: "Careers", purpose: "Applications and questions about roles.", box: "careers" },
  { value: "grievance", team: "Complaints", purpose: "A complaint about a service you have received from us.", box: "grievance" },
  { value: "debt-resolution", team: "Debt resolution", purpose: "Help for individuals in financial distress, through our CSR support team.", box: "csr.support" },
] as const;

/** What still has to be supplied before the site can go public. */
export function launchGaps(): string[] {
  const gaps: string[] = [];
  if (!FIRM.legalName) gaps.push("Legal name of the company (footer, terms and privacy policy).");
  if (!FIRM.cin) gaps.push("Corporate Identity Number (regulatory disclosures).");
  if (!FIRM.registeredOffice) gaps.push("Registered office address (regulatory disclosures and privacy policy).");
  if (!FIRM.emailDomain) gaps.push("Email domain, so team addresses can be published.");
  if (FIRM.registrations.length === 0) gaps.push("SEBI, RBI and overseas registrations, one row per entity and activity.");
  if (FIRM.leadership.length < 2) gaps.push("Names and roles of the leadership beyond the Chairman, such as the CEO and CIO (ownership and governance page).");
  if (!FIRM.grievanceOfficer) gaps.push("Grievance officer's name and email (grievance redressal page).");
  if (!FIRM.complianceOfficer) gaps.push("Compliance officer's name and email (regulatory disclosures and grievance redressal).");
  if (!FIRM.founded) gaps.push("Founding year, shown under the wordmark as in the original design (EST. MCMLXX for 1970).");
  if (!FIRM.officeHours) gaps.push("Office hours, shown on the home page's Global Operations cards.");
  for (const l of LOCATIONS) if (!FIRM.addresses[l.city]) gaps.push(`Address for ${l.city}, or confirmation that it has no public address.`);
  return gaps;
}
