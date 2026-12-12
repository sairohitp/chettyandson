import type { Config } from "@react-router/dev/config";

const STATIC_SITE = process.env.VITE_STATIC_SITE === "true";

export default (
  STATIC_SITE
    ? {
        // GitHub Pages: no server. Every page is pre-rendered to HTML at build time.
        ssr: false,
        basename: "/chettyandson/",
        async prerender({ getStaticPaths }) {
          const { allPaths } = await import("./app/lib/urls");
          return [...new Set([...getStaticPaths(), ...allPaths(), "/search", "/sitemap.xml"])];
        },
      }
    : { ssr: true }
) satisfies Config;
