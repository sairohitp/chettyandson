# Launch checklist

The site must not go public until every item below is done. `npm run check:launch` checks the first section automatically.

## 1. Firm facts (fill in `app/content/firm.ts`)

Pages hide anything still empty, so nothing unconfirmed is shown. Supply:

- Legal name, year founded, Corporate Identity Number and registered office. The year founded appears under the wordmark as in the original design ("EST. MCMLXX" for 1970); until it is set, the line reads "MUMBAI".
- Office hours (`FIRM.officeHours`). The original design showed an "Office Hours" row on each Global Operations card; it stays hidden until real hours are supplied.
- Email domain. Until it is set, every page sends visitors to the contact form instead of an address.
- Every registration, one row per entity and activity, exactly as on the certificate. SEBI numbers start INZ (stock broker), INM (merchant banker), INH (research analyst), INA (investment adviser), INP (portfolio manager), IN/AIF (alternative investment fund).
- Leadership names and roles.
- Grievance officer and compliance officer, with email addresses.
- Address (street and district) for each location, or confirmation that a location has no public address.

## 1a. Home page statements to confirm

- Guiding Principles (Integrity Without Exception, Long Horizons, Clients First), taken from the About page.
- Regulatory & Client Information, Official Notice and Fraudulent Claims Notice. The fraud notice points visitors to the National Cyber Crime Helpline (1930) and cybercrime.gov.in.
- Market Snapshot instruments in `app/lib/markets.ts`: US-listed funds and currency pairs stand in for local indices. Confirm each symbol is served on the Twelve Data plan you buy; a symbol the plan does not cover shows as "Not available".

## 2. Licences behind each business (cannot be checked by code)

Each business and platform on the site is described as offered today. Before launch, either confirm it is live and authorised, or remove it:

| Business | Needs, in India |
|---|---|
| Investment banking (M&A, ECM, DCM, open offers) | SEBI merchant banker registration |
| Securities broking, equities, prime services | SEBI stock broker registration and exchange memberships; clearing membership for clearing |
| Research | SEBI research analyst registration |
| Asset management | SEBI portfolio manager and/or AIF registration; a separate SEBI-approved AMC for mutual funds |
| Private markets | SEBI AIF registration for each fund |
| Consumer, commercial and private banking; C&S Ledger deposits | RBI banking licence. Section 7 of the Banking Regulation Act, 1949 restricts use of the words "bank", "banker" and "banking" in a name for the purpose of business |
| Securities services (custody, debenture trustee) | SEBI custodian and debenture trustee registrations |
| C&S Ledger | RBI and SEBI permissions for tokenised deposits or securities |
| London, Singapore, Dubai | FCA, MAS and DFSA or SCA authorisation if any regulated activity is carried on there |

## 3. Statements to confirm

- Ownership and governance: owned by the Chetty family through its family office; CEO, investment committee, CIO and analysts as described on `/about/governance`; risk, compliance and audit independent of the businesses.
- Own portfolio described generically on `/about/governance` (listed equities, real estate, vineyards and agricultural land, early-stage companies, quantitative strategies, in India and abroad). The notes named specific holdings; they are deliberately not published.
- "PC" in the notes is read as private credit.
- Location roles on `/about/presence`. London, Singapore and Dubai are described as connections, not offices, following the brief.

## 4. Operations

- Form submissions are stored in the database, but nothing notifies your team yet. Add email notification (for example Cloudflare Email Routing) or a staff view before launch, or the contact page's promise of a reply cannot be kept.
- Have counsel review the privacy policy, terms (governing law: India, courts at Mumbai), disclaimer and grievance pages.
- Market data: Twelve Data's free plan is for non-commercial use. It is acceptable while the site is private; buy a plan that permits public display before launch.
- Hosting: GitHub Pages sites are public even from a private repository. For a private preview, use Cloudflare Workers behind Cloudflare Access instead.
