import { Icon } from "~/components/icons";
import { ContentSection, TextLink } from "~/components/ui";

/** GitHub Pages build: unknown paths are served 404.html, which renders this view in the browser. */
export default function NotFound() {
  return (
    <>
      <title>Page not found | Chetty & Son</title>
      <ContentSection title="Page not found">
        <div className="text-center text-gray-600 pt-8">
          <Icon name="search" className="w-12 h-12 mx-auto mb-4" />
          <p className="text-lg">The address may be mistyped, or the page may have moved.</p>
          <p className="text-base mt-2">
            Return to the <TextLink to="/">home page</TextLink>, use the search icon at the top of the page, or browse the <TextLink to="/sitemap">sitemap</TextLink>.
          </p>
        </div>
      </ContentSection>
    </>
  );
}
