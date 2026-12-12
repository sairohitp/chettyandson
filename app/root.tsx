import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import type { Route } from "./+types/root";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { PageHeader, TextLink } from "./components/ui";
import "./app.css";

export const links: Route.LinksFunction = () => [{ rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg`, type: "image/svg+xml" }];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fdfdfd" />
        <Meta />
        <Links />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main id="main" className="mx-auto w-full max-w-page flex-1 px-4 pt-10 sm:px-6 md:pt-14">
          {children}
        </main>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/** Shown in the GitHub Pages 404.html while the browser works out which page to render. */
export function HydrateFallback() {
  return null;
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const title = notFound ? "Page not found" : "Something went wrong";
  const detail = notFound
    ? "The address may be mistyped, or the page may have moved."
    : isRouteErrorResponse(error)
      ? `${error.status} ${error.statusText}`
      : "An unexpected error occurred while loading this page.";
  const stack = import.meta.env.DEV && error instanceof Error ? error.stack : undefined;

  return (
    <div className="mx-auto max-w-read">
      <title>{`${title} | Chetty & Son`}</title>
      <PageHeader title={title} lead={detail} />
      <p>
        Return to the <TextLink to="/">home page</TextLink>, search with Ctrl K, or browse the <TextLink to="/sitemap">sitemap</TextLink>.
      </p>
      {stack && (
        <pre className="mt-8 overflow-x-auto bg-wash p-4 text-xs">
          <code>{stack}</code>
        </pre>
      )}
    </div>
  );
}
