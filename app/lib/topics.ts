/** Choices offered by the forms. Kept apart from lib/forms.ts so pages can use them without loading the validation library. */

export const HONEYPOT = "company_website";

export const CONTACT_TOPICS = [
  { value: "general", label: "General enquiry" },
  { value: "investor-relations", label: "Investor relations" },
  { value: "media", label: "Media" },
  { value: "careers", label: "Careers" },
  { value: "ventures", label: "Ventures" },
  { value: "family-trust", label: "Family trust and estate" },
  { value: "private-clients", label: "Private clients" },
  { value: "grievance", label: "Complaint or grievance" },
] as const;

export const SUBSCRIPTION_TOPICS = [
  { value: "results", label: "Results and annual reports", group: "Shareholders" },
  { value: "letters", label: "Chairman's letter", group: "Shareholders" },
  { value: "quarterly-review", label: "The Quarterly Review", group: "Publications" },
  { value: "global-ledger", label: "The Global Ledger", group: "Publications" },
  { value: "alerts", label: "Price action alerts", group: "Markets" },
  { value: "podcasts", label: "Podcasts", group: "Markets" },
  { value: "courses", label: "Course intakes", group: "Education" },
  { value: "events", label: "Events and webinars", group: "Education" },
  { value: "simulator", label: "Trading simulator", group: "Education" },
  { value: "challenge", label: "Investment Challenge", group: "Education" },
] as const;

