import { data } from "react-router";
import { parseForm, subscriptionSchema } from "~/lib/forms";
import { saveSubscription } from "~/server/forms.server";
import type { Route } from "./+types/subscribe";

export { default, meta } from "~/pages/subscribe";

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const result = parseForm(subscriptionSchema, form, ["topics"]);
  if (!result.ok) return data({ ...result, topics: form.getAll("topics").map(String) }, { status: 400 });
  const outcome = result.spam ? "saved" : await saveSubscription(result.data.email, result.data.topics);
  return { ok: true as const, outcome, count: result.data.topics.length };
}
