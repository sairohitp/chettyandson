import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import type { Route } from "./+types/root";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Icon } from "./components/icons";
import { ContentSection, TextLink } from "./components/ui";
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
      <body className="font-sans min-h-screen flex flex-col">
        <Header />
        <main id="main" className="flex-grow w-full max-w-body mx-auto px-6 py-12">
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
    <>
      <title>{`${title} | Chetty & Son`}</title>
      <ContentSection title={title}>
        <div className="text-center text-gray-600 pt-8">
          <Icon name="search" className="w-12 h-12 mx-auto mb-4" />
          <p className="text-lg">{detail}</p>
          <p className="text-base mt-2">
            Return to the <TextLink to="/">home page</TextLink>, use the search icon at the top of the page, or browse the <TextLink to="/sitemap">sitemap</TextLink>.
          </p>
        </div>
        {stack && (
          <pre className="mt-8 overflow-x-auto bg-gray-50 p-4 text-xs text-left">
            <code>{stack}</code>
          </pre>
        )}
      </ContentSection>
    </>
  );
}
