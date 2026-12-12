import { data, Form } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { Note, PageHeader, Section, TextLink } from "~/components/ui";
import { parseForm, securitySchema } from "~/lib/forms";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import { saveSubmission } from "~/server/forms.server";
import type { Route } from "./+types/security";

export const meta = () => pageMeta(PAGES.security);

export async function action({ request }: Route.ActionArgs) {
  const result = parseForm(securitySchema, await request.formData());
  if (!result.ok) return data(result, { status: 400 });
  if (!result.spam) await saveSubmission("security", { email: result.data.email, message: result.data.message });
  return { ok: true as const };
}

export default function Security({ actionData }: Route.ComponentProps) {
  const failed = actionData && !actionData.ok ? actionData : undefined;
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.security.title}
        trail={trailFor(PAGES.security.path, PAGES.security.title)}
        lead="If you have found a vulnerability in this website, please tell us privately so that we can fix it."
      />
      <Section title="Scope and rules" id="scope">
        <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-faint">
          <li>In scope: this website and its forms.</li>
          <li>Do not access, change or delete data that is not yours, and stop as soon as you have shown the issue.</li>
          <li>Do not run denial-of-service tests, automated scans at high volume, or social engineering.</li>
          <li>Give us reasonable time to fix the issue before you disclose it publicly.</li>
        </ul>
      </Section>
      <Section title="Send a report" id="report">
        {actionData?.ok ? (
          <FormNotice tone="ok">
            <p className="font-semibold">Thank you. Your report has been received.</p>
          </FormNotice>
        ) : (
          <Form method="post" className="relative space-y-5" noValidate>
            {failed && <FormNotice tone="error">Please correct the fields marked below.</FormNotice>}
            <Field name="message" label="Description" required rows={8} hint="The affected page, the steps to reproduce the issue, and its impact." defaultValue={failed?.values.message} error={failed?.errors.message} />
            <Field name="email" label="Email" type="email" autoComplete="email" hint="Only if you would like us to follow up." defaultValue={failed?.values.email} error={failed?.errors.email} />
            <Honeypot />
            <Submit>Send report</Submit>
            <Note>
              Please do not include passwords or personal data belonging to others. See the <TextLink to="/legal/privacy">privacy policy</TextLink>.
            </Note>
          </Form>
        )}
      </Section>
    </div>
  );
}
