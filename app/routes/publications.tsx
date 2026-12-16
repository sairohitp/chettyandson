import { EncyclopediaVisual, MagazineVisual, NewspaperVisual, PublicationSection } from "~/components/Press";
import { PageHeader } from "~/components/ui";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.press);

export default function Publications() {
  return (
    <PageHeader
      title="The C&S Press: The Tangible Asset of Knowledge"
      trail={trailFor(PAGES.press.path, PAGES.press.title)}
      lead="In an era of fleeting digital information, we reaffirm our commitment to substance, clarity, and permanence. The C&S Press is our new global print media division, dedicated to producing the world's most insightful, meticulously crafted financial publications. We believe true knowledge is a tangible asset."
    >
      <div className="mt-24">
        <PublicationSection
          title="The C&S Quarterly Review"
          subtitle="The Definitive Financial Journal"
          visual={<MagazineVisual />}
          cta={{ label: "Become a Subscriber", to: PAGES.subscribe.path }}
        >
          Each quarter, our research division distills its most profound insights into a single, comprehensive volume. This is not a magazine; it is a hardbound, exquisitely printed
          journal of record, featuring deep-dive analysis, exhaustive case studies, and mind-numbing financial reports. Built to be read, retained, and referenced for years to come.
        </PublicationSection>

        <hr className="my-24 border-gray-300" />

        <PublicationSection
          title="The Global Ledger"
          subtitle="The World's Financial Daily"
          visual={<NewspaperVisual />}
          cta={{ label: "Explore Distribution", to: `${PAGES.contact.path}?topic=general#message` }}
          imagePosition="right"
        >
          Unparalleled in scope and ambition. The Global Ledger is our daily financial newspaper, delivering high-quality, detailed reporting from every market on earth. Through a
          proprietary, AI-driven translation and printing network, we publish daily in over 7,000 languages, ensuring every investor, everywhere, has access to the same high-caliber
          intelligence.
        </PublicationSection>

        <hr className="my-24 border-gray-300" />

        <PublicationSection
          title="The Chetty Compendium: Volumes I-X"
          subtitle="The Ultimate Financial Encyclopedia"
          visual={<EncyclopediaVisual />}
          cta={{ label: "Inquire for Acquisition", to: `${PAGES.contact.path}?topic=general#message` }}
        >
          The capstone of our educational arm. This ultra-premium, 10-volume encyclopedia is the most comprehensive financial reference ever created. It covers the entire spectrum of
          financial knowledge, from the history of trade and investment law to the intricacies of M&A, CFA curriculum, and institutional auditing. An invaluable, lifelong resource for
          the serious student of finance.
        </PublicationSection>
      </div>
    </PageHeader>
  );
}
