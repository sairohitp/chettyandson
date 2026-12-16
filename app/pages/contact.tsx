import { useActionData, Form, useSearchParams } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { ContactCard, OfficeDirectory } from "~/components/Blocks";
import { Icon } from "~/components/icons";
import { DataTable, Mail, Note, PageHeader, SubSection, TextLink } from "~/components/ui";
import { email, TEAMS } from "~/content/firm";
import { CONTACT_TOPICS } from "~/lib/topics";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import type { action } from "~/routes/contact";

export const meta = () => pageMeta(PAGES.contact);

/** The original design's primary contact directory. */
const PRIMARY = [
  { title: "General Inquiries", text: "For all general questions about the firm.", box: "info" },
  { title: "Investor Relations", text: "For shareholders and investment analysts.", box: "ir" },
  { title: "Media Room", text: "For press and media inquiries.", box: "media" },
  { title: "Career Opportunities", text: "To inquire about joining our team.", box: "careers" },
  { title: "Venture Capital", text: "For founders seeking investment.", box: "ventures" },
  { title: "Family Trust & Estate", text: "For private legacy planning services.", box: "legacy" },
  { title: "Concierge Services", text: "24/7 for our VVIP clients.", box: "concierge" },
  { title: "Exchange Partnerships", text: "For inquiries about exchange integration.", box: "partnerships" },
  { title: "Memberships", text: "For exchange membership inquiries.", box: "memberships" },
  { title: "Debt Resolution Support", text: "Confidential help for individuals in financial distress.", box: "csr.support" },
];

const GRIEVANCE = [
  { box: "grievanceofficer", days: 3 },
  { box: "seniorgrievanceofficer", days: 5 },
  { box: "chiefgrievanceofficer", days: 7 },
];

export default function Contact() {
  const actionData = useActionData<typeof action>();
  const [params] = useSearchParams();
  const preset = CONTACT_TOPICS.some((t) => t.value === params.get("topic")) ? (params.get("topic") ?? "") : "";
  const failed = actionData && !actionData.ok ? actionData : undefined;
  const values = failed?.values ?? {};

  return (
    <PageHeader
      title={PAGES.contact.title}
      trail={trailFor(PAGES.contact.path, PAGES.contact.title)}
      lead="We are a global, multi-faceted organisation committed to being accessible and responsive. This central hub is designed to direct your inquiry to the right team, ensuring a timely and accurate response, no matter where you are in the world."
    >
      <SubSection title="Primary Contact Directory" id="primary">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRIMARY.map((c) => (
            <ContactCard key={c.box} title={c.title} box={c.box}>
              {c.text}
            </ContactCard>
          ))}
        </div>
      </SubSection>

      <SubSection title="Send a Direct Message" id="message">
        {actionData?.ok ? (
          <FormNotice tone="ok">
            <p className="text-xl font-bold">Thank you. Your message has been received.</p>
            <p className="mt-2 text-gray-700">
              The relevant team will reply to the email address you gave. We keep your message as described in our <TextLink to="/legal/privacy">privacy policy</TextLink>.
            </p>
          </FormNotice>
        ) : (
          <Form method="post" className="relative space-y-6" noValidate>
            {failed && <FormNotice tone="error">Please correct the fields marked below.</FormNotice>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field name="name" label="Name" required autoComplete="name" defaultValue={values.name} error={failed?.errors.name} />
              <Field name="email" label="Email" type="email" required autoComplete="email" defaultValue={values.email} error={failed?.errors.email} />
            </div>
            <Field name="topic" label="Topic" required options={CONTACT_TOPICS} defaultValue={values.topic ?? preset} error={failed?.errors.topic} />
            <Field name="message" label="Message" required rows={6} defaultValue={values.message} error={failed?.errors.message} />
            <Honeypot />
            <Submit>Send Message</Submit>
            <Note>
              We store your name, email, topic and message for up to 12 months. See the <TextLink to="/legal/privacy">privacy policy</TextLink>.
            </Note>
          </Form>
        )}
      </SubSection>

      <SubSection title="Every Team" id="directory">
        <div className="space-y-4">
          <DataTable
            rows={[...TEAMS]}
            rowKey={(t) => t.value}
            columns={[
              { header: "Team", cell: (t) => <span className="font-semibold">{t.team}</span> },
              { header: "For", cell: (t) => <span className="text-gray-700">{t.purpose}</span> },
              {
                header: "How",
                cell: (t) => {
                  const box = email(t.box);
                  return box ? <Mail box={box} /> : <TextLink to={`/contact?topic=${t.value}#message`}>Use the form</TextLink>;
                },
              },
            ]}
          />
          <Note>
            Complaints are handled as described in <TextLink to="/legal/grievance-redressal">Grievance Redressal</TextLink>, including how to escalate to SEBI.
          </Note>
        </div>
      </SubSection>

      <SubSection title="Our Global Offices" id="locations">
        <OfficeDirectory />
        <p className="mt-4">
          <TextLink to="/about/global-offices">Office details and regional pages</TextLink>
        </p>
      </SubSection>

      <SubSection title="Formal Correspondence & Grievance Redressal" id="grievance">
        <div className="space-y-6">
          <ContactCard title="Regulatory & Compliance" box="compliance">
            For inquiries from government bodies, regulatory agencies, or for matters related to legal compliance, please contact our Office of the General Counsel.
          </ContactCard>
          <div>
            <h4 className="font-serif text-[1.5rem] mb-2">Grievance Redressal Mechanism</h4>
            <p className="text-gray-700 mb-3">We are committed to resolving all client concerns. Please follow the escalation path below; open a level to see its contact details.</p>
            <ol className="border-t border-gray-900">
              {GRIEVANCE.map((g, i) => (
                <li key={g.box} className="border-b border-gray-300">
                  <details className="group">
                    <summary className="flex items-center gap-4 py-3 cursor-pointer list-none">
                      <span className="w-[3.2rem] h-[3.2rem] rounded-full border border-gray-900 inline-flex items-center justify-center font-serif text-[1.5rem]">{i + 1}</span>
                      <span className="font-semibold flex-grow">Level {i + 1} Grievance Officer</span>
                      <Icon name="chevron-down" className="w-5 h-5 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="pb-4 pl-[4.8rem] space-y-1 text-gray-800">
                      <p>
                        Email: <Mail box={email(g.box) ?? ""} />
                      </p>
                      <p>Expected turnaround: {g.days} business days</p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
            <Note>
              If you are not satisfied after Level 3, you can escalate to SEBI as described in <TextLink to="/legal/grievance-redressal">Grievance Redressal</TextLink>.
            </Note>
          </div>
        </div>
      </SubSection>
    </PageHeader>
  );
}
