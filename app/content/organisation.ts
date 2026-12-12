import { email } from "~/lib/site";

export const people = [
  {
    name: "A. Chetty",
    role: "Chairman of the Board",
    bio: "Founded the firm in 1970 and has chaired the board since. Decides, with the board, how the firm's capital is allocated between its operating companies, its funds and new investments, and writes the annual letter to shareholders. Portfolio manager of the Chetty & Son Value Fund since 1985.",
  },
  {
    name: "K. Chetty",
    role: "Chief Executive Officer",
    bio: "Joined in 1998 as an analyst and became chief executive in 2016. Oversees the operating companies, whose chief executives report to the CEO, and has managed the American Enterprise Fund since 2009.",
  },
  {
    name: "S. Iyer",
    role: "Chief Financial Officer",
    bio: "Responsible for financial reporting, treasury and internal controls across the group. Previously an audit partner at an accounting firm.",
  },
  {
    name: "J. Rao",
    role: "General Counsel and Corporate Secretary",
    bio: "Leads legal, regulatory and governance matters for the group, including acquisitions and compliance at the operating companies.",
  },
];

export type Office = {
  city: string;
  country: string;
  /** Street and district only. */
  address: string;
  role: string;
  box: string;
  region: "Americas" | "EMEA" | "Asia-Pacific";
  headquarters?: boolean;
};

export const offices: Office[] = [
  { city: "New York", country: "United States", address: "Hudson Yards, Manhattan", role: "Headquarters, US asset management, Latin America coverage", box: email("newyork"), region: "Americas", headquarters: true },
  { city: "London", country: "United Kingdom", address: "London Bridge Street, Southwark", role: "European research and trading", box: email("london"), region: "EMEA" },
  { city: "Dubai", country: "United Arab Emirates", address: "Sheikh Mohammed bin Rashid Boulevard, Downtown Dubai", role: "Gulf research and private clients", box: email("dubai"), region: "EMEA" },
  { city: "Mumbai", country: "India", address: "Bandra Kurla Complex, Mumbai", role: "C&S Mutual Fund (India) and oversight of the operating companies", box: email("mumbai"), region: "Asia-Pacific" },
  { city: "Singapore", country: "Singapore", address: "Marina Boulevard, Marina Bay", role: "South-East Asia research", box: email("singapore"), region: "Asia-Pacific" },
  { city: "Sydney", country: "Australia", address: "Barangaroo Avenue, Barangaroo", role: "Australia and New Zealand research", box: email("sydney"), region: "Asia-Pacific" },
];

/** Who to write to. One address per purpose; no telephone numbers on this demonstration site. */
export const contacts = [
  { team: "General enquiries", purpose: "Questions about the firm.", box: email("info") },
  { team: "Investor relations", purpose: "Shareholders, analysts and report requests.", box: email("ir") },
  { team: "Media", purpose: "Journalists and press requests.", box: email("media") },
  { team: "Careers", purpose: "Applications and questions about roles.", box: email("careers") },
  { team: "Ventures", purpose: "Founders seeking early-stage investment.", box: email("ventures") },
  { team: "Family trust and estate", purpose: "Trust, estate and succession planning.", box: email("legacy") },
  { team: "Private clients", purpose: "Private banking and concierge, for existing clients.", box: email("privateclients") },
  { team: "Compliance", purpose: "Regulators, auditors and legal notices.", box: email("compliance") },
];

export const grievanceLevels = [
  { level: 1, title: "Client service", box: email("clientservice"), response: "We acknowledge within 2 business days and aim to resolve within 10." },
  { level: 2, title: "Grievance officer", box: email("grievance"), response: "If you are not satisfied with the first response. Reply within 15 business days." },
  { level: 3, title: "Chief compliance officer", box: email("cco"), response: "Final internal review. Reply within 21 business days, with details of the regulator you may approach." },
];

export type ExchangeVenue = { name: string; country: string; trades: string };

/** Venues where the firm invests. We reach them through brokers; we have no partnership with any exchange. */
export const venues: ExchangeVenue[] = [
  { name: "New York Stock Exchange and Nasdaq", country: "United States", trades: "Equities held by the US funds and the holding company." },
  { name: "CME Group exchanges (CME, CBOT, NYMEX, COMEX)", country: "United States", trades: "Interest-rate, equity-index, energy and metals futures used for hedging." },
  { name: "London Stock Exchange", country: "United Kingdom", trades: "UK and international equities for the Global Endeavor Fund." },
  { name: "National Stock Exchange of India and BSE", country: "India", trades: "Equities and index derivatives for the Indian schemes." },
  { name: "Singapore Exchange", country: "Singapore", trades: "South-East Asian equities." },
  { name: "Australian Securities Exchange", country: "Australia", trades: "Australian equities." },
  { name: "Dubai Financial Market", country: "United Arab Emirates", trades: "Gulf equities, in small positions." },
  { name: "B3", country: "Brazil", trades: "Brazilian equities for the Global Endeavor Fund." },
];
