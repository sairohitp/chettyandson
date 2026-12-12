import { useActionData, Form } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { Note, PageHeader, TextLink } from "~/components/ui";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import type { action } from "~/routes/feedback";

export const meta = () => pageMeta(PAGES.feedback);

export default function Feedback() {
  const actionData = useActionData<typeof action>();
  const failed = actionData && !actionData.ok ? actionData : undefined;
  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.feedback.title}
        trail={trailFor(PAGES.feedback.path, PAGES.feedback.title)}
        lead="Tell us about a broken link, a confusing page, an accessibility barrier or anything else we should fix."
      />
      {actionData?.ok ? (
        <FormNotice tone="ok">
          <p className="font-semibold">Thank you. Your feedback has been received.</p>
        </FormNotice>
      ) : (
        <Form method="post" className="relative space-y-5" noValidate>
          {failed && <FormNotice tone="error">Please correct the fields marked below.</FormNotice>}
          <Field name="message" label="Your feedback" required rows={6} hint="Include the page address if your feedback is about a particular page." defaultValue={failed?.values.message} error={failed?.errors.message} />
          <Field name="email" label="Email" type="email" autoComplete="email" hint="Only if you would like a reply." defaultValue={failed?.values.email} error={failed?.errors.email} />
          <Honeypot />
          <Submit>Send feedback</Submit>
          <Note>
            Stored for up to 12 months. See the <TextLink to="/legal/privacy">privacy policy</TextLink>.
          </Note>
        </Form>
      )}
    </div>
  );
}
