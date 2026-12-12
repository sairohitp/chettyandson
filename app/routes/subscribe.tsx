import { data, Form, useSearchParams } from "react-router";
import { Field, FormNotice, Honeypot, Submit } from "~/components/forms";
import { Note, PageHeader, Section, TextLink } from "~/components/ui";
import { parseForm, subscriptionSchema } from "~/lib/forms";
import { PAGES, pageMeta, trailFor } from "~/lib/site";
import { SUBSCRIPTION_TOPICS } from "~/lib/topics";
import { saveSubscription } from "~/server/forms.server";
import type { Route } from "./+types/subscribe";

export const meta = () => pageMeta(PAGES.subscribe);

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const result = parseForm(subscriptionSchema, form, ["topics"]);
  if (!result.ok) return data({ ...result, topics: form.getAll("topics").map(String) }, { status: 400 });
  const outcome = result.spam ? "saved" : await saveSubscription(result.data.email, result.data.topics);
  return { ok: true as const, outcome, count: result.data.topics.length };
}

const groups = [...new Set(SUBSCRIPTION_TOPICS.map((t) => t.group))];

export default function Subscribe({ actionData }: Route.ComponentProps) {
  const [params] = useSearchParams();
  const failed = actionData && !actionData.ok ? actionData : undefined;
  const checked = new Set(failed?.topics ?? params.getAll("topic"));

  return (
    <div className="mx-auto max-w-read">
      <PageHeader
        title={PAGES.subscribe.title}
        trail={trailFor(PAGES.subscribe.path, PAGES.subscribe.title)}
        lead="Choose what you would like to receive. To change your choices later, enter the same address and choose again. To unsubscribe from everything, submit with no topics ticked."
      />
      {actionData?.ok ? (
        <FormNotice tone="ok">
          <p className="font-semibold">
            {actionData.outcome === "removed" ? "Your address has been removed from every list." : `Your choices have been saved (${actionData.count} ${actionData.count === 1 ? "topic" : "topics"}).`}
          </p>
          <p className="mt-1 text-muted">This demonstration site records your choices but does not send email.</p>
        </FormNotice>
      ) : (
        <Form method="post" className="relative space-y-8" noValidate>
          {failed && <FormNotice tone="error">Please correct the fields marked below.</FormNotice>}
          <Field name="email" label="Email" type="email" required autoComplete="email" defaultValue={failed?.values.email} error={failed?.errors.email} />
          {groups.map((group) => (
            <Section key={group} title={group}>
              <fieldset>
                <legend className="sr-only">{group}</legend>
                <ul className="grid gap-x-8 sm:grid-cols-2">
                  {SUBSCRIPTION_TOPICS.filter((t) => t.group === group).map((t) => (
                    <li key={t.value}>
                      <label className="flex min-h-11 cursor-pointer items-center gap-3">
                        <input type="checkbox" name="topics" value={t.value} defaultChecked={checked.has(t.value)} className="size-4 accent-accent" />
                        {t.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            </Section>
          ))}
          <Honeypot />
          <Submit pendingLabel="Saving">Save my choices</Submit>
          <Note>
            We keep your address and choices until you remove them. See the <TextLink to="/legal/privacy">privacy policy</TextLink>.
          </Note>
        </Form>
      )}
    </div>
  );
}
