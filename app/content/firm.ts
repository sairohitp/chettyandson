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
  /** Domain for published email addresses, as in the original design (careers@chettyandson.com and so on). */
  emailDomain: "chettyandson.com" as string | null,
  /** One row per regulated entity and activity, exactly as on the regulator's certificate. */
  registrations: [] as Registration[],
  /** As named in the original design's Our People page. */
  leadership: [
    { name: "A. Chetty", role: "Chairman" },
    { name: "K. Chetty", role: "Chief Executive Officer" },
    { name: "S. Iyer", role: "Chief Financial Officer" },
    { name: "J. Rao", role: "General Counsel & Corporate Secretary" },
  ] as Person[],
  grievanceOfficer: null as Officer | null,
  complianceOfficer: null as Officer | null,
  /**
   * Office address for each location, keyed by city name, as written in the original design. The original gave no
   * address for New York beyond its headquarters line, and none for Bengaluru or Delhi.
   */
  addresses: {
    "New York": "30 Hudson Yards, Floor 77, New York, NY 10001",
    London: "The Shard, 32 London Bridge Street, London SE1 9SG",
    Dubai: "Burj Khalifa, 1 Sheikh Mohammed bin Rashid Boulevard, Dubai",
    Mumbai: "Jio World Centre, Bandra Kurla Complex, Mumbai 400051",
    Singapore: "Marina Bay Financial Centre, 8 Marina Boulevard, Singapore 018981",
    Sydney: "International Towers, Tower 2, 200 Barangaroo Avenue, Sydney NSW 2000",
  } as Record<string, string>,
  /** Mailbox for each location, as in the original design. */
  officeBoxes: {
    "New York": "corporate",
    London: "emea",
    Dubai: "mea",
    Mumbai: "apac",
    Singapore: "sea",
    Sydney: "australia",
    Bengaluru: "apac",
    Delhi: "apac",
  } as Record<string, string>,
  /**
   * Telephone numbers. The original design's numbers, (212) 555-1400 to 1412, use the 555 exchange that is reserved
   * for fiction in North America, so none is published until the firm supplies real ones.
   */
  phones: {} as Record<string, string>,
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
  { value: "general", team: "General enquiries", purpose: "All general questions about the firm.", box: "info" },
  { value: "investor-relations", team: "Investor relations", purpose: "Shareholders and investment analysts.", box: "ir" },
  { value: "ventures", team: "Venture capital", purpose: "Founders seeking investment. Pitch decks welcome.", box: "ventures" },
  { value: "legacy", team: "Family trust & estate", purpose: "Private legacy planning, trusts and estate settlement.", box: "legacy" },
  { value: "concierge", team: "Concierge services", purpose: "Around-the-clock requests from our private clients.", box: "concierge" },
  { value: "partnerships", team: "Exchange partnerships", purpose: "Exchange integration and market access.", box: "partnerships" },
  { value: "memberships", team: "Memberships", purpose: "Exchange membership enquiries.", box: "memberships" },
  { value: "compliance", team: "Regulatory & compliance", purpose: "Government bodies, regulators and legal compliance, through the Office of the General Counsel.", box: "compliance" },
] as const;

export type Team = (typeof TEAMS)[number];
export const team = (value: Team["value"]): Team => TEAMS.find((t) => t.value === value)!;

/** The team a page's contact card names, chosen by the page's section. The longest matching prefix wins. */
const SECTION_TEAMS: [prefix: string, team: Team["value"]][] = [
  ["/investment-banking", "investment-banking"],
  ["/global-markets", "markets"],
  ["/research", "markets"],
  ["/markets", "partnerships"],
  ["/reference/membership", "memberships"],
  ["/reference", "partnerships"],
  ["/banking", "banking"],
  ["/advisory", "advisory"],
  ["/wealth-management/concierge", "concierge"],
  ["/wealth-management/family-trust", "legacy"],
  ["/wealth-management", "wealth"],
  ["/asset-management", "wealth"],
  ["/private-markets/venture-capital", "ventures"],
  ["/private-markets", "private-markets"],
  ["/platforms", "platforms"],
  ["/investor-relations", "investor-relations"],
  ["/about/media-room", "media"],
  ["/newsroom", "media"],
  ["/careers", "careers"],
  ["/about/corporate-citizenship", "debt-resolution"],
  ["/legal/grievance-redressal", "grievance"],
  ["/legal", "compliance"],
];

export function teamFor(path: string): Team {
  const match = SECTION_TEAMS.filter(([prefix]) => path === prefix || path.startsWith(`${prefix}/`)).sort((a, b) => b[0].length - a[0].length)[0];
  return team(match ? match[1] : "general");
}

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
  if (Object.keys(FIRM.phones).length === 0) gaps.push("Telephone numbers: the original design's (212) 555 numbers are fictional and are not published.");
  return gaps;
}
