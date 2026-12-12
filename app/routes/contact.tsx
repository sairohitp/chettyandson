import { data, Form, useSearchParams } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { DataTable, Mail, Note, PageHeader, Section, TextLink } from "~/components/ui";
import { contacts, grievanceLevels, offices } from "~/content/organisation";
import { contactSchema, parseForm } from "~/lib/forms";
import { CONTACT_TOPICS } from "~/lib/topics";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import { saveSubmission } from "~/server/forms.server";
import type { Route } from "./+types/contact";

export const meta = () => pageMeta(PAGES.contact);

export async function action({ request }: Route.ActionArgs) {
  const result = parseForm(contactSchema, await request.formData());
  if (!result.ok) return data(result, { status: 400 });
  if (!result.spam) await saveSubmission("contact", result.data);
  return { ok: true as const };
}

export default function Contact({ actionData }: Route.ComponentProps) {
  const [params] = useSearchParams();
  const preset = CONTACT_TOPICS.some((t) => t.value === params.get("topic")) ? (params.get("topic") ?? "") : "";
  const failed = actionData && !actionData.ok ? actionData : undefined;
  const values = failed?.values ?? {};

  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.contact.title}
        trail={trailFor(PAGES.contact.path, PAGES.contact.title)}
        lead="Write to the team that can help, or send us a message with the form below. We reply within two business days."
      />

      <Section title="Send a message" id="message">
        {actionData?.ok ? (
          <FormNotice tone="ok">
            <p className="font-semibold">Thank you. Your message has been received.</p>
            <p className="mt-1 text-muted">This is a demonstration site, so no one will reply, but your message was stored as described in our <TextLink to="/legal/privacy">privacy policy</TextLink>.</p>
          </FormNotice>
        ) : (
          <Form method="post" className="relative space-y-5" noValidate>
            {failed && <FormNotice tone="error">Please correct the fields marked below.</FormNotice>}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="name" label="Name" required autoComplete="name" defaultValue={values.name} error={failed?.errors.name} />
              <Field name="email" label="Email" type="email" required autoComplete="email" defaultValue={values.email} error={failed?.errors.email} />
            </div>
            <Field name="topic" label="Topic" required options={CONTACT_TOPICS} defaultValue={values.topic ?? preset} error={failed?.errors.topic} />
            <Field name="message" label="Message" required rows={6} defaultValue={values.message} error={failed?.errors.message} />
            <Honeypot />
            <Submit>Send message</Submit>
            <Note>
              We store your name, email, topic and message for up to 12 months. See the <TextLink to="/legal/privacy">privacy policy</TextLink>.
            </Note>
          </Form>
        )}
      </Section>

      <Section title="Who to write to" id="directory">
        <DataTable
          rows={contacts}
          rowKey={(c) => c.box}
          columns={[
            { header: "Team", cell: (c) => <span className="font-semibold">{c.team}</span> },
            { header: "For", cell: (c) => <span className="text-muted">{c.purpose}</span> },
            { header: "Email", cell: (c) => <Mail box={c.box} /> },
          ]}
        />
      </Section>

      <Section title="Complaints and grievances" id="grievances">
        <p className="mb-5 leading-relaxed">If something has gone wrong, tell us. Each level reviews the decision of the one before it.</p>
        <ol className="divide-y divide-rule border-y border-rule">
          {grievanceLevels.map((g) => (
            <li key={g.level} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <span className="text-sm font-semibold text-muted">Level {g.level}</span>
              <div>
                <p className="font-semibold">
                  {g.title}: <Mail box={g.box} />
                </p>
                <p className="mt-1 text-muted">{g.response}</p>
              </div>
            </li>
          ))}
        </ol>
        <Note>
          Investors in our Indian schemes can also escalate to SEBI. See <TextLink to="/reference/guidance">Regulatory Guidance</TextLink>.
        </Note>
      </Section>

      <Section title="Offices" id="offices" aside={<TextLink to="/offices">All offices</TextLink>}>
        <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {offices.map((o) => (
            <li key={o.city}>
              <p className="font-semibold">
                {o.city}
                {o.headquarters && <span className="font-normal text-muted"> (headquarters)</span>}
              </p>
              <p className="text-muted">{o.address}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
