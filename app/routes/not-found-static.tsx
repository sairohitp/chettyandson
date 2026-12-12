import { PageHeader, TextLink } from "~/components/ui";

/** GitHub Pages build: unknown paths are served 404.html, which renders this view in the browser. */
export default function NotFound() {
  return (
    <div className="mx-auto max-w-read">
      <title>Page not found | Chetty & Son</title>
      <PageHeader title="Page not found" lead="The address may be mistyped, or the page may have moved." />
      <p>
        Return to the <TextLink to="/">home page</TextLink>, search with Ctrl K, or browse the <TextLink to="/sitemap">sitemap</TextLink>.
      </p>
    </div>
  );
}
