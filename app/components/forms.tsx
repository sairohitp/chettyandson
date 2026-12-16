import type { ReactNode } from "react";
import { useNavigation } from "react-router";
import { STATIC_SITE } from "~/lib/target";
import { HONEYPOT } from "~/lib/topics";

/** The original form control. */
const control = "text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-black aria-invalid:border-black aria-invalid:border-2";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  defaultValue?: string;
  type?: "text" | "email";
  autoComplete?: string;
  rows?: number;
  options?: readonly { value: string; label: string }[];
};

/** Labelled input, textarea or select with an inline error message tied to the control. */
export function Field({ name, label, error, hint, required, defaultValue, type = "text", autoComplete, rows, options }: FieldProps) {
  const id = `f-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const common = { id, name, required, defaultValue, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy };
  return (
    <div>
      <label htmlFor={id} className="block text-base font-semibold mb-2">
        {label}
        {!required && <span className="text-xs font-normal text-gray-500"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 mb-2 text-sm text-gray-500">
          {hint}
        </p>
      )}
      {options ? (
        <select {...common} className={control}>
          <option value="">Choose one</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...common} rows={rows} className={`${control} leading-relaxed`} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} className={control} />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-gray-900">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden from people and assistive technology; bots that fill every field reveal themselves. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={HONEYPOT}>Leave this field empty</label>
      <input id={HONEYPOT} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function Submit({ children, pendingLabel = "Sending" }: { children: ReactNode; pendingLabel?: string }) {
  const navigation = useNavigation();
  const pending = navigation.state === "submitting";
  if (STATIC_SITE) {
    return (
      <div className="space-y-3">
        <p className="p-4 border border-gray-200 bg-gray-50/50 text-gray-700">
          Forms are switched off on this static copy of the site, which is hosted on GitHub Pages and has no server to receive messages.
        </p>
        <button type="submit" disabled className="w-full bg-black text-white font-semibold px-6 py-3 rounded-sm text-lg opacity-50">
          {children}
        </button>
      </div>
    );
  }
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-black text-white font-semibold px-6 py-3 rounded-sm hover:bg-gray-700 transition-colors duration-200 text-lg disabled:opacity-70"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

export function FormNotice({ tone, children }: { tone: "ok" | "error"; children: ReactNode }) {
  return (
    <div role={tone === "ok" ? "status" : "alert"} className={`p-6 border border-gray-200 bg-gray-50/50 ${tone === "ok" ? "text-gray-900" : "font-semibold text-gray-900"}`}>
      {children}
    </div>
  );
}
