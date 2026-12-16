import { useActionData, Form, useSearchParams } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { Note, PageHeader, TextLink } from "~/components/ui";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import { SUBSCRIPTION_TOPICS } from "~/lib/topics";
import type { action } from "~/routes/subscribe";

export const meta = () => pageMeta(PAGES.subscribe);

const groups = [...new Set(SUBSCRIPTION_TOPICS.map((t) => t.group))];

export default function Subscribe() {
  const actionData = useActionData<typeof action>();
  const [params] = useSearchParams();
  const failed = actionData && !actionData.ok ? actionData : undefined;
  const checked = new Set(failed?.topics ?? params.getAll("topic"));

  return (
    <PageHeader
      title={PAGES.subscribe.title}
      trail={trailFor(PAGES.subscribe.path, PAGES.subscribe.title)}
      lead="Choose what you would like to receive. To change your choices later, enter the same address and choose again. To unsubscribe from everything, submit with no topics ticked."
    >
      {actionData?.ok ? (
        <FormNotice tone="ok">
          <p className="text-xl font-bold">
            {actionData.outcome === "removed" ? "Your address has been removed from every list." : `Your choices have been saved (${actionData.count} ${actionData.count === 1 ? "topic" : "topics"}).`}
          </p>
          <p className="mt-2 text-gray-700">You can change or withdraw your choices at any time by submitting this form again.</p>
        </FormNotice>
      ) : (
        <Form method="post" className="relative space-y-8 max-w-3xl" noValidate>
          {failed && <FormNotice tone="error">Please correct the fields marked below.</FormNotice>}
          <Field name="email" label="Email" type="email" required autoComplete="email" defaultValue={failed?.values.email} error={failed?.errors.email} />
          {groups.map((group) => (
            <fieldset key={group} className="pt-8 border-t border-gray-200">
              <legend className="float-left w-full mb-6 text-2xl font-bold">{group}</legend>
              <ul className="clear-both grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {SUBSCRIPTION_TOPICS.filter((t) => t.group === group).map((t) => (
                  <li key={t.value}>
                    <label className="flex cursor-pointer items-center gap-3 text-base text-gray-800">
                      <input type="checkbox" name="topics" value={t.value} defaultChecked={checked.has(t.value)} className="w-4 h-4 accent-blue-900" />
                      {t.label}
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          ))}
          <Honeypot />
          <Submit pendingLabel="Saving">Save My Choices</Submit>
          <Note>
            We keep your address and choices until you remove them. See the <TextLink to="/legal/privacy">privacy policy</TextLink>.
          </Note>
        </Form>
      )}
    </PageHeader>
  );
}
