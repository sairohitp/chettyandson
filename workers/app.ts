import { createRequestHandler } from "react-router";
import { getDb } from "../app/server/db.server";
import { purgeOldSubmissions } from "../app/server/forms.server";

const requestHandler = createRequestHandler(() => import("virtual:react-router/server-build"), import.meta.env.MODE);

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export default {
  async fetch(request) {
    const response = await requestHandler(request);
    const headers = new Headers(response.headers);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!headers.has(k)) headers.set(k, v);
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },

  /** Daily job (see triggers in wrangler.jsonc): enforces the 12-month retention stated in the privacy policy. */
  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(purgeOldSubmissions(getDb(env.DB)));
  },
} satisfies ExportedHandler<Env>;
