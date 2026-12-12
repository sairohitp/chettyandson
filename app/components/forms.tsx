import type { ReactNode } from "react";
import { useNavigation } from "react-router";
import { STATIC_SITE } from "~/lib/target";
import { HONEYPOT } from "~/lib/topics";

const control = "mt-1 block w-full border border-rule-strong bg-white px-3 text-base text-ink aria-invalid:border-down";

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
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {!required && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {options ? (
        <select {...common} className={`${control} min-h-11`}>
          <option value="">Choose one</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...common} rows={rows} className={`${control} py-2 leading-relaxed`} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} className={`${control} min-h-11`} />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-down">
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
        <p className="border border-rule bg-wash px-4 py-3 text-sm leading-relaxed">
          Forms are switched off on this static copy of the site, which is hosted on GitHub Pages and has no server to receive messages.
        </p>
        <button type="submit" disabled className="inline-flex min-h-11 w-full items-center justify-center bg-accent px-6 font-semibold text-white opacity-50 sm:w-auto">
          {children}
        </button>
      </div>
    );
  }
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 w-full items-center justify-center bg-accent px-6 font-semibold text-white transition-colors hover:bg-[#172f73] active:translate-y-px disabled:opacity-70 sm:w-auto"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

export function FormNotice({ tone, children }: { tone: "ok" | "error"; children: ReactNode }) {
  return (
    <div role={tone === "ok" ? "status" : "alert"} className={`border px-4 py-3 ${tone === "ok" ? "border-up/40 bg-up/5" : "border-down/40 bg-down/5"}`}>
      {children}
    </div>
  );
}
