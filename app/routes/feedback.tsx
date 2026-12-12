import { data } from "react-router";
import { feedbackSchema, parseForm } from "~/lib/forms";
import { saveSubmission } from "~/server/forms.server";
import type { Route } from "./+types/feedback";

export { default, meta } from "~/pages/feedback";

export async function action({ request }: Route.ActionArgs) {
  const result = parseForm(feedbackSchema, await request.formData());
  if (!result.ok) return data(result, { status: 400 });
  if (!result.spam) await saveSubmission("feedback", { email: result.data.email, message: result.data.message });
  return { ok: true as const };
}
