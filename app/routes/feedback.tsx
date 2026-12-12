import { data, Form } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { Note, PageHeader, TextLink } from "~/components/ui";
import { feedbackSchema, parseForm } from "~/lib/forms";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import { saveSubmission } from "~/server/forms.server";
import type { Route } from "./+types/feedback";

export const meta = () => pageMeta(PAGES.feedback);

export async function action({ request }: Route.ActionArgs) {
  const result = parseForm(feedbackSchema, await request.formData());
  if (!result.ok) return data(result, { status: 400 });
  if (!result.spam) await saveSubmission("feedback", { email: result.data.email, message: result.data.message });
  return { ok: true as const };
}

export default function Feedback({ actionData }: Route.ComponentProps) {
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
