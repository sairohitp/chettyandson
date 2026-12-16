# Launch checklist

The site must not go public until every item below is done. `npm run check:launch` checks the first section automatically.

## 1. Firm facts (fill in `app/content/firm.ts`)

Pages hide anything still empty, so nothing unconfirmed is shown. Supply:

- Legal name, Corporate Identity Number and registered office. (Year founded: 1970, confirmed; shown as "EST. MCMLXX" under the wordmark. The original design's footer said "Chetty & Son Inc."; "Inc." is not an Indian company suffix, so the footer uses the legal name once it is supplied.)
- Office hours are set to the US 23/5 trading day (`FIRM.officeHours`): 21:00 New York time on Sunday to 20:00 on Friday, paused 20:00 to 21:00. Each Global Operations card shows them in local time.
- Email domain. Until it is set, every page sends visitors to the contact form instead of an address.
- Every registration, one row per entity and activity, exactly as on the certificate. SEBI numbers start INZ (stock broker), INM (merchant banker), INH (research analyst), INA (investment adviser), INP (portfolio manager), IN/AIF (alternative investment fund).
- Leadership names and roles beyond the Chairman, A. Chetty (CEO, CIO, investment committee).
- Grievance officer and compliance officer, with email addresses.
- Address (street and district) for each location, or confirmation that a location has no public address.

## 1a. Home page statements to confirm

- Guiding Principles (Integrity Without Exception, Long Horizons, Clients First), taken from the About page.
- Regulatory & Client Information, Official Notice and Fraudulent Claims Notice. The fraud notice points visitors to the National Cyber Crime Helpline (1930) and cybercrime.gov.in.
- Market Snapshot instruments in `app/lib/markets.ts`, on Yahoo Finance symbols. Thirty of the original design's 36 tiles are shown as designed. Six have no free feed and use the closest listed stand-in, named on the tile: UK 10-Yr Gilt (iShares Core UK Gilts ETF), SG 10-Yr Bond (ABF Singapore Bond ETF), SGX Iron Ore (Copper futures), India 10-Yr Bond (Nippon India long-term gilt ETF), Aus 10-Yr Bond (Vanguard Australian Government Bond ETF) and Iron Ore in CNY (BHP Group).
- The C&S Press (The Quarterly Review, The Global Ledger, The Chetty Compendium), the Debt Resolution initiative and the Chairman's quote, restored from the original design. Confirm: "printed in over 7,000 languages"; "We are not traders" beside the Sales & Trading business; "family-managed trust" as the firm's structure; the magazine cover's "Q3 2024"; LEED-certified offices.
- Documents the original linked to but which do not exist yet: the Chairman's letters for the last five years, Gift Pledge Letters, the Commemorative Book, and the four corporate citizenship reports and policies. Until each is published, its link opens the contact form.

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
| New York, London, Dubai, Singapore, Sydney | SEC/FINRA, FCA, DFSA or SCA, MAS and ASIC authorisation if any regulated activity is carried on there |

## 3. Statements to confirm

- Ownership and governance: owned by the Chetty family through its family office; CEO, investment committee, CIO and analysts as described on `/about/governance`; risk, compliance and audit independent of the businesses.
- Own portfolio described generically on `/about/governance` (listed equities, real estate, vineyards and agricultural land, early-stage companies, quantitative strategies, in India and abroad). The notes named specific holdings; they are deliberately not published.
- "PC" in the notes is read as private credit.
- Location roles on `/about/presence`. New York, London, Dubai, Singapore and Sydney are described as connections, not offices, following the brief.

## 3a. Restored original pages: statements to confirm

The original pages (concierge, family trust, ventures, investments, operating companies, mutual funds, investor relations, markets, education, reference, our people, media room and others) are restored in `app/content/docs/restored.ts` and `holdings.ts`, with further sections in `enrich.ts`. Confirm these before launch:

- Financial figures (ISINs, prices, NAVs, AUM, expense ratios, holdings, P&L) are hidden by `SHOW_UNCONFIRMED_FIGURES = false` in `holdings.ts` until confirmed.
- Private Banking claims: the 10% deposit return (the word "guaranteed" was removed), the 40% benefits, the zero-downtime and no-chargeback promises, and Z+ security. These need compliance sign-off.
- Investor Relations and the Media Room describe a US-listed company (SEC filings, CTY.A and CTY.B, EquiServe as transfer agent). This conflicts with a family-owned Indian firm; confirm or remove.
- The original headquarters address was New York; Mumbai is now the headquarters. Office addresses in `firm.ts` need confirming.
- Telephone numbers: the original 555 numbers are fictional and are not published. Add real numbers in `FIRM.phones`.
- Operating company emails at their own domains were replaced with the firm's investor relations mailbox.
- Author attributions to the University of Chicago and MIT on Academic Resources were removed, as they could not be verified.
- Corrected facts: CME SOFR futures replaced Eurodollar futures in 2023; the Dubai Mercantile Exchange is now the Gulf Mercantile Exchange (since 2 September 2024); TOCOM is part of JPX (since 2019); the ELSS wording no longer cites section 80C.

## 4. Operations

- Form submissions are stored in the database, but nothing notifies your team yet. Add email notification (for example Cloudflare Email Routing) or a staff view before launch, or the contact page's promise of a reply cannot be kept.
- Have counsel review the privacy policy, terms (governing law: India, courts at Mumbai), disclaimer and grievance pages.
- Market data: Yahoo Finance's terms allow personal, non-commercial use only, and commercial use or redistribution needs Yahoo's written permission (legal.yahoo.com). Acceptable while the site is private; before launch, obtain that permission or move to a licensed feed (for example the exchanges' own licensed distributors).
- Quote refresh for the GitHub Pages copy: `.github/workflows/quotes.yml` runs on its schedule only once it is on the default branch. The repository is public, so its Actions minutes are free.
- Hosting: GitHub Pages sites are public even from a private repository. For a private preview, use Cloudflare Workers behind Cloudflare Access instead.
