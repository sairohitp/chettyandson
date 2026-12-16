import { useActionData, Form, useSearchParams } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { DataTable, Mail, Note, PageHeader, ServiceItem, SubSection, TextLink } from "~/components/ui";
import { email, LOCATIONS, TEAMS } from "~/content/firm";
import { CONTACT_TOPICS } from "~/lib/topics";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import type { action } from "~/routes/contact";

export const meta = () => pageMeta(PAGES.contact);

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
      lead="Choose the team you need and send us a message. The right person will reply to the email address you give."
    >
      <SubSection title="Send a Message" id="message">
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

      <SubSection title="Who to Write To" id="directory">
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

      <SubSection title="Where We Work" id="locations">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LOCATIONS.map((l) => (
            <ServiceItem key={l.city} icon="map-pin" title={`${l.city} (${l.kind})`}>
              {l.role}
            </ServiceItem>
          ))}
        </div>
      </SubSection>
    </PageHeader>
  );
}
