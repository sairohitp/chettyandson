import { reactRouter } from "@react-router/dev/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

/** npm run build:pages sets VITE_STATIC_SITE=true to produce the static GitHub Pages copy. */
const STATIC_SITE = process.env.VITE_STATIC_SITE === "true";

export default defineConfig({
  base: STATIC_SITE ? "/chettyandson/" : "/",
  plugins: [...(STATIC_SITE ? [] : [cloudflare({ viteEnvironment: { name: "ssr" } })]), tailwindcss(), reactRouter()],
  define: { "import.meta.env.VITE_STATIC_SITE": JSON.stringify(STATIC_SITE ? "true" : "false") },
  resolve: {
    tsconfigPaths: true,
    alias: STATIC_SITE ? { "cloudflare:workers": fileURLToPath(new URL("./app/server/stubs/cloudflare-workers.ts", import.meta.url)) } : {},
  },
});
