import { useActionData, Form } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { Note, PageHeader, SubSection, TextLink } from "~/components/ui";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import type { action } from "~/routes/security";

export const meta = () => pageMeta(PAGES.security);

export default function Security() {
  const actionData = useActionData<typeof action>();
  const failed = actionData && !actionData.ok ? actionData : undefined;
  return (
    <PageHeader
      title={PAGES.security.title}
      trail={trailFor(PAGES.security.path, PAGES.security.title)}
      lead="If you have found a vulnerability in this website, please tell us privately so that we can fix it."
    >
      <SubSection title="Scope and Rules" id="scope">
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>In scope: this website and its forms.</li>
          <li>Do not access, change or delete data that is not yours, and stop as soon as you have shown the issue.</li>
          <li>Do not run denial-of-service tests, automated scans at high volume, or social engineering.</li>
          <li>Give us reasonable time to fix the issue before you disclose it publicly.</li>
        </ul>
      </SubSection>
      <SubSection title="Send a Report" id="report">
        {actionData?.ok ? (
          <FormNotice tone="ok">
            <p className="text-xl font-bold">Thank you. Your report has been received.</p>
          </FormNotice>
        ) : (
          <Form method="post" className="relative space-y-6 max-w-3xl" noValidate>
            {failed && <FormNotice tone="error">Please correct the fields marked below.</FormNotice>}
            <Field name="message" label="Description" required rows={8} hint="The affected page, the steps to reproduce the issue, and its impact." defaultValue={failed?.values.message} error={failed?.errors.message} />
            <Field name="email" label="Email" type="email" autoComplete="email" hint="Only if you would like us to follow up." defaultValue={failed?.values.email} error={failed?.errors.email} />
            <Honeypot />
            <Submit>Send Report</Submit>
            <Note>
              Please do not include passwords or personal data belonging to others. See the <TextLink to="/legal/privacy">privacy policy</TextLink>.
            </Note>
          </Form>
        )}
      </SubSection>
    </PageHeader>
  );
}
