import type { ReactNode } from "react";
import type { FormState } from "@/lib/validation";

export function Field({
  id,
  label,
  hint,
  error,
  children,
  optional,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string[];
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="ml-1 font-normal text-ink-soft">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="field-hint mt-1">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error[0]}
        </p>
      )}
    </div>
  );
}

export function ChipGroup({
  name,
  legend,
  options,
  selected,
  error,
  type = "checkbox",
  hint,
}: {
  name: string;
  legend: string;
  options: readonly string[];
  selected?: string | string[];
  error?: string[];
  type?: "checkbox" | "radio";
  hint?: string;
}) {
  const isSelected = (o: string) => (Array.isArray(selected) ? selected.includes(o) : selected === o);
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="field-label">{legend}</legend>
      {hint && <p className="field-hint -mt-0.5 mb-2">{hint}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const id = `${name}-${o.replace(/\W+/g, "-").toLowerCase()}`;
          return (
            <span key={o} className="relative">
              <input
                id={id}
                type={type}
                name={name}
                value={o}
                defaultChecked={isSelected(o)}
                className="chip-input"
              />
              <label htmlFor={id} className="chip">
                {o}
              </label>
            </span>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className="field-error">
          {error[0]}
        </p>
      )}
    </fieldset>
  );
}

/** Hidden field that only bots fill in */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Company
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormAlert({ state }: { state: FormState }) {
  if (!state.message || state.ok) return null;
  return (
    <p role="alert" className="rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-danger">
      {state.message}
    </p>
  );
}

export const val = (state: FormState, key: string) => {
  const v = state.values?.[key];
  return typeof v === "string" ? v : undefined;
};

export const invalid = (state: FormState, key: string) =>
  state.errors?.[key] ? { "aria-invalid": true as const, "aria-describedby": `${key}-error` } : {};
