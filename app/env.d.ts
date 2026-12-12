// Secrets are not listed in wrangler.jsonc, so `wrangler types` cannot see them.
declare namespace Cloudflare {
  interface Env {
    /** Twelve Data API key. Local: .dev.vars. Production: `wrangler secret put TWELVE_DATA_API_KEY`. */
    TWELVE_DATA_API_KEY?: string;
  }
}

interface ImportMetaEnv {
  /** "true" in the GitHub Pages build. Set by vite.config.ts. */
  readonly VITE_STATIC_SITE?: string;
}
