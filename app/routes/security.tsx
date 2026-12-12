import { data } from "react-router";
import { parseForm, securitySchema } from "~/lib/forms";
import { saveSubmission } from "~/server/forms.server";
import type { Route } from "./+types/security";

export { default, meta } from "~/pages/security";

export async function action({ request }: Route.ActionArgs) {
  const result = parseForm(securitySchema, await request.formData());
  if (!result.ok) return data(result, { status: 400 });
  if (!result.spam) await saveSubmission("security", { email: result.data.email, message: result.data.message });
  return { ok: true as const };
}
