## Chetty & Son

Website for Chetty & Son, an Indian investment bank and financial-services group headquartered in Mumbai. Before it goes public, supply the firm facts listed in [docs/launch-checklist.md](docs/launch-checklist.md); `npm run check:launch` reports what is still missing. [docs/offerings-map.md](docs/offerings-map.md) records which benchmark firms' offerings each business and platform draws on.

- Live app (previous static version): https://sairohitp.github.io/chettyandson/
- Project page: https://sairohitp.github.io/chettyandson/project/
- All projects: https://sairohitp.github.io/portfolio/

### Features

- Server-rendered pages for every business (investment banking, global markets, research, banking, wealth, asset management, private markets, advisory), six client platforms, insights, the firm and its legal and regulatory pages
- Firm facts (legal name, registrations, leadership, addresses, email domain) kept in one file, `app/content/firm.ts`; pages show nothing that has not been supplied
- Live market quotes from Twelve Data, fetched on the server and cached in D1 for 15 minutes; if the provider fails, the last good copy is shown and marked, and prices are never estimated
- The original design kept as written: 10px root scale, Inter, Feather icons, hover mega menu, icon cards, Global Operations clock cards and Market Snapshot tiles
- Global Operations cards for Mumbai, Bengaluru, Delhi, Singapore, Dubai and London, with live local time and exchange status, including the Singapore Exchange lunch break
- NYSE holidays computed from the exchange's rules
- Contact, feedback, security and subscription forms, validated on the server and stored in Cloudflare D1, with a daily job that deletes submissions after 12 months
- Site search from the header's search icon (or Ctrl K / Cmd K), a sitemap page, sitemap.xml and robots.txt
- No cookies, no analytics, self-hosted typeface

### Tech stack

React 19, React Router 8 (framework mode, server rendering), TypeScript, Tailwind CSS 4, Vite, Zod, Drizzle ORM, Cloudflare Workers and D1, Vitest.

### Run locally

| Task | Command |
|---|---|
| Install | `npm install` |
| Create the local database | `npm run db:migrate:local` |
| Run the dev server | `npm run dev`, then visit http://localhost:5173 |
| Type-check | `npm run typecheck` |
| Run the app tests | `npm test` |
| Build | `npm run build` |
| Build the project page | `make site` |
| Preview the project page | `make serve`, then visit http://localhost:8000 |
| Run the project page tests | `make test` |
| Run the project page in Docker | `make docker`, then visit http://localhost:8080 |

Live quotes need a Twelve Data API key. Copy `.dev.vars.example` to `.dev.vars` and set `TWELVE_DATA_API_KEY`. Without a key the site works and says that quotes are not configured.

### Deploy to Cloudflare

1. `npx wrangler d1 create chettyandson`, then put the printed `database_id` in `wrangler.jsonc`.
2. `npx wrangler secret put TWELVE_DATA_API_KEY`
3. `npm run deploy` (builds, applies migrations to the remote database and deploys the Worker).

Twelve Data's free plan is licensed for personal and internal use. A public site that displays its data needs a plan that permits it.

### Static copy for GitHub Pages

`make pages` builds a pre-rendered copy into `_pages/` for https://sairohitp.github.io/chettyandson/. It has no server, so forms are switched off, live quotes are not shown and search runs in the browser. `make deploy-pages` builds it and commits it to the `gh-pages` branch. GitHub Pages must be set to serve that branch (Settings, Pages). A GitHub Pages site is public on the internet even when the repository is private.

### Project structure

| Path | Contents |
|---|---|
| `app/routes.ts` | Route table |
| `app/routes/` | Route modules; `doc.tsx` renders every plain content page |
| `app/content/` | Firm facts (`firm.ts`), page copy (`docs/`) and insights |
| `app/components/` | Header, footer, search panel, market board and shared UI |
| `app/lib/` | Site map, market hours, holidays, search, forms and formatting |
| `app/server/` | Database schema, form storage and the market data service |
| `workers/app.ts` | Worker entry: request handler, security headers and the daily retention job |
| `drizzle/` | Database migrations |
| `site/`, `scripts/` | Project page and its build script |
| `wrangler.jsonc` | Cloudflare configuration |

### License

See [LICENSE](LICENSE).
