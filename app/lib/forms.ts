import { z } from "zod";
import { CONTACT_TOPICS, HONEYPOT as HONEYPOT_FIELD, SUBSCRIPTION_TOPICS } from "./topics";

export { CONTACT_TOPICS, SUBSCRIPTION_TOPICS };

/** Name of the hidden honeypot input. People never fill it in; simple bots do. */
export { HONEYPOT } from "./topics";

/** Form schemas shared by the route actions and their tests. Everything here is pure: no database access. */

const topicValues = <T extends readonly { value: string }[]>(list: T) => list.map((t) => t.value) as [T[number]["value"], ...T[number]["value"][]];

const trimmed = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`);
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.").max(254, "Enter a valid email address."));
const optionalEmail = z.union([z.literal(""), email]).optional().transform((v) => v || null);

export const contactSchema = z.object({
  name: trimmed(120).min(1, "Enter your name."),
  email,
  topic: z.enum(topicValues(CONTACT_TOPICS), "Choose a topic."),
  message: trimmed(5000).min(10, "Write at least 10 characters."),
});

export const feedbackSchema = z.object({
  message: trimmed(5000).min(10, "Write at least 10 characters."),
  email: optionalEmail,
});

export const securitySchema = z.object({
  message: trimmed(10000).min(20, "Describe the issue in at least 20 characters."),
  email: optionalEmail,
});

export const subscriptionSchema = z.object({
  email,
  topics: z.array(z.enum(topicValues(SUBSCRIPTION_TOPICS))).max(SUBSCRIPTION_TOPICS.length),
});

export type FieldErrors = Record<string, string | undefined>;
export type FormResult<T> = { ok: true; data: T; spam: boolean } | { ok: false; errors: FieldErrors; values: Record<string, string> };


/** Reads a FormData into a schema. Multi-value fields named in `arrays` are read with getAll. */
export function parseForm<S extends z.ZodType>(schema: S, form: FormData, arrays: string[] = []): FormResult<z.output<S>> {
  const raw: Record<string, unknown> = {};
  const values: Record<string, string> = {};
  for (const key of new Set(form.keys())) {
    if (key === HONEYPOT_FIELD) continue;
    if (arrays.includes(key)) raw[key] = form.getAll(key).map(String);
    else {
      const v = form.get(key);
      raw[key] = typeof v === "string" ? v : "";
      values[key] = String(raw[key]);
    }
  }
  for (const key of arrays) raw[key] ??= [];
  const spam = String(form.get(HONEYPOT_FIELD) ?? "").trim() !== "";
  const result = schema.safeParse(raw);
  if (!result.success) {
    const errors: FieldErrors = {};
    for (const issue of result.error.issues) {
      const field = String(issue.path[0] ?? "form");
      errors[field] ??= issue.message;
    }
    return { ok: false, errors, values };
  }
  return { ok: true, data: result.data, spam };
}
