import { data } from "react-router";
import { contactSchema, parseForm } from "~/lib/forms";
import { saveSubmission } from "~/server/forms.server";
import type { Route } from "./+types/contact";

export { default, meta } from "~/pages/contact";

export async function action({ request }: Route.ActionArgs) {
  const result = parseForm(contactSchema, await request.formData());
  if (!result.ok) return data(result, { status: 400 });
  if (!result.spam) await saveSubmission("contact", result.data);
  return { ok: true as const };
}
