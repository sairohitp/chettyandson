import type { ReactNode } from "react";
import { Link } from "react-router";
import { Icon } from "~/components/icons";
import { Mail, PageHeader, ServiceItem, SubSection, TextLink } from "~/components/ui";
import { email } from "~/content/firm";
import { PAGES, pageMeta, trailFor } from "~/lib/site";

export const meta = () => pageMeta(PAGES.citizenship);

const csrBox = email("csr.support");
const CONTACT_CSR = `${PAGES.contact.path}?topic=debt-resolution#message`;

/** The original listed four documents. Until each is published, its link opens the contact form to request a copy. */
function DocLink({ children }: { children: ReactNode }) {
  return (
    <li>
      <Link to={`${PAGES.contact.path}?topic=general#message`} className="text-blue-900 hover:underline flex items-center">
        <Icon name="file-text" className="w-4 h-4 mr-2 flex-shrink-0" />
        {children}
      </Link>
    </li>
  );
}

export default function CorporateCitizenship() {
  return (
    <PageHeader
      title={PAGES.citizenship.title}
      trail={trailFor(PAGES.citizenship.path, PAGES.citizenship.title)}
      lead="We believe our responsibility extends far beyond the boardroom and the balance sheet. As a global financial institution, we have a profound duty to contribute to inclusive development and act as responsible stewards of the environment and the communities we serve. Our Corporate Social Responsibility (CSR) initiatives are not an obligation, but a core part of our identity."
    >
      <div className="mt-16 pt-8 border-t border-gray-200">
        <div className="p-8 border border-blue-200 bg-blue-50/50 text-center">
          <div className="w-24 h-24 bg-white border border-blue-200 rounded-full mx-auto flex items-center justify-center mb-4">
            <Icon name="life-buoy" className="w-12 h-12 text-blue-800" />
          </div>
          <h3 className="mb-4 text-2xl text-blue-900">Our Debt Resolution Initiative: A Helping Hand</h3>
          <p className="max-w-3xl mx-auto text-gray-800">
            Financial hardship should not be a solitary struggle. As a cornerstone of our CSR commitment, we offer a dedicated Debt Resolution service for individuals in financial distress.
            This is not a business line; it is a lifeline. We do not run from those facing trouble; we work alongside them, providing expert guidance, compassionate support, and tangible
            solutions to help them regain their financial footing.
          </p>
          <p className="mt-6 font-semibold">
            If you or someone you know needs help, please reach out to our dedicated CSR support team
            {csrBox ? (
              <>
                {" "}
                at:
                <br />
                <Mail box={csrBox} />
              </>
            ) : (
              <>
                {" "}
                through our <TextLink to={CONTACT_CSR}>contact form</TextLink>.
              </>
            )}
          </p>
        </div>
      </div>

      <div className="mt-16">
        <SubSection title="Sustainability & Our Footprint">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ServiceItem icon="archive" title="Minimalist Values in Practice">
              Our philosophy of "less but better" extends to our operations. We prioritize substance over spectacle, minimizing waste, digitizing processes, and focusing on resource
              efficiency to reduce our corporate footprint.
            </ServiceItem>
            <ServiceItem icon="wind" title="Green & Sustainable Spaces">
              Our global offices are designed to be low-impact, high-efficiency environments. We invest in LEED-certified buildings, renewable energy sources, and sustainable materials to
              create healthy, productive workspaces that respect our planet.
            </ServiceItem>
          </div>
        </SubSection>
      </div>

      <div className="mt-16">
        <SubSection title="Community Engagement & Philanthropy">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ServiceItem icon="users" title="NGO Partnerships & Events">
              We actively partner with and sponsor non-governmental organizations on a local and global scale, supporting events and initiatives focused on education, healthcare, and
              sustainable development.
            </ServiceItem>
            <ServiceItem icon="award" title="Employee Volunteer Programs">
              We empower and encourage our employees to give back to their communities by providing paid volunteer days and matching charitable contributions to causes they are passionate
              about.
            </ServiceItem>
          </div>
        </SubSection>
      </div>

      <div className="mt-16">
        <SubSection title="Reports & Policies">
          <p className="mb-8 text-gray-700">
            Our commitment to corporate citizenship is documented in our public reports and internal policies, ensuring transparency and accountability.
          </p>
          <ul className="space-y-3">
            <DocLink>Annual Corporate Citizenship Report</DocLink>
            <DocLink>Climate Stewardship Policy</DocLink>
            <DocLink>Diversity and Inclusion Statement</DocLink>
            <DocLink>Community Investment Program</DocLink>
          </ul>
        </SubSection>
      </div>
    </PageHeader>
  );
}
