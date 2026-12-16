#!/usr/bin/env bash
# Build the static GitHub Pages copy into _pages/, served at https://sairohitp.github.io/chettyandson/.
# Every page is pre-rendered; forms are switched off because there is no server. Market quotes are read from
# quotes.json, written here and refreshed by .github/workflows/quotes.yml.
set -euo pipefail
cd "$(dirname "$0")/.."

rm -rf build _pages
npm run build:pages

mkdir -p _pages
cp -R build/client/chettyandson/. _pages/   # pre-rendered pages, written under the basename
cp -R build/client/assets _pages/assets
cp build/client/favicon.svg build/client/*.webp _pages/
cp build/client/index.html _pages/404.html   # app shell: unknown paths render the not-found page in the browser
touch _pages/.nojekyll                       # serve folders that start with an underscore as-is
node --experimental-strip-types scripts/fetch_quotes.ts _pages/quotes.json \
  || echo "Warning: quotes could not be fetched; the Market Snapshot will say prices are unavailable."

echo "Built _pages/ with $(find _pages -name index.html | wc -l | tr -d ' ') pages."
