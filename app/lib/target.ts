/**
 * Build target. The full site runs on Cloudflare Workers. The GitHub Pages build (npm run build:pages)
 * pre-renders every page to static files, so features that need a server are switched off there.
 */
export const STATIC_SITE = import.meta.env.VITE_STATIC_SITE === "true";

/** Public address of the static copy, used for absolute URLs in sitemap.xml. */
export const PAGES_URL = "https://sairohitp.github.io/chettyandson";
