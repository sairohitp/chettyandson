/** Choices offered by the forms. Kept apart from lib/forms.ts so pages can use them without loading the validation library. */

export const HONEYPOT = "company_website";

export const CONTACT_TOPICS = [
  { value: "general", label: "General enquiry" },
  { value: "investment-banking", label: "Investment banking" },
  { value: "markets", label: "Global markets" },
  { value: "wealth", label: "Wealth management" },
  { value: "private-markets", label: "Private markets" },
  { value: "banking", label: "Banking" },
  { value: "advisory", label: "Strategy and advisory" },
  { value: "platforms", label: "Platforms" },
  { value: "media", label: "Media" },
  { value: "careers", label: "Careers" },
  { value: "grievance", label: "Complaints" },
  { value: "debt-resolution", label: "Debt resolution support" },
  { value: "investor-relations", label: "Investor relations" },
  { value: "ventures", label: "Venture capital pitch" },
  { value: "legacy", label: "Family trust and estate" },
  { value: "concierge", label: "Concierge services" },
  { value: "partnerships", label: "Exchange partnerships" },
  { value: "memberships", label: "Memberships" },
  { value: "compliance", label: "Regulatory and compliance" },
] as const;

export const SUBSCRIPTION_TOPICS = [
  { value: "capital-markets", label: "Capital markets", group: "Insights" },
  { value: "private-capital", label: "Private capital", group: "Insights" },
  { value: "wealth-and-family", label: "Wealth and family", group: "Insights" },
  { value: "institute", label: "Chetty & Son Institute", group: "Insights" },
  { value: "announcements", label: "Firm announcements", group: "Firm" },
  { value: "careers", label: "Careers and recruiting dates", group: "Firm" },
] as const;
