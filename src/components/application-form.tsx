"use client";

import Link from "next/link";
import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitApplication } from "@/app/actions";
import { allRoles, languageOptions, shiftOptions } from "@/lib/services";
import { site } from "@/lib/site";
import type { FormState } from "@/lib/validation";
import { ChipGroup, Field, FormAlert, Honeypot, invalid, val } from "./form-bits";

const initial: FormState = { ok: false };
const jobShifts = shiftOptions.filter((s) => s !== "Not sure yet" && s !== "One-time visit");

export function ApplicationForm({ defaultRole }: { defaultRole?: string }) {
  const [state, action, pending] = useActionState(submitApplication, initial);

  if (state.ok) {
    return (
      <div role="status" className="rounded-card border border-line bg-white p-6">
        <CheckCircle2 size={20} strokeWidth={1.75} className="text-leaf" aria-hidden="true" />
        <h3 className="mt-2 text-h3">You are registered</h3>
        <p className="mt-2 max-w-prose">{state.message}</p>
        <p className="mt-4 text-ink-soft">
          Keep your phone on. If your number changes, call us on {site.phoneDisplay}.
        </p>
      </div>
    );
  }

  const e = state.errors ?? {};
  const roles = state.values?.roles ?? (defaultRole ? [defaultRole] : []);
  return (
    <form action={action} className="relative grid gap-6" noValidate>
      <Honeypot />
      <FormAlert state={state} />

      <ChipGroup name="roles" legend="Which job do you want?" hint="Choose all that apply." options={allRoles} selected={roles} error={e.roles} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="a-name" label="Full name" error={e.name}>
          <input id="a-name" name="name" className="field" autoComplete="name" required defaultValue={val(state, "name")} {...invalid(state, "name")} />
        </Field>
        <Field id="a-phone" label="Mobile number" hint="We will call you on this number." error={e.phone}>
          <input id="a-phone" name="phone" type="tel" inputMode="numeric" className="field field-narrow" autoComplete="tel" placeholder="10-digit number" required defaultValue={val(state, "phone")} {...invalid(state, "phone")} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="a-gender" label="Gender" optional>
          <select id="a-gender" name="gender" className="field" defaultValue={val(state, "gender") ?? ""}>
            <option value="">Choose</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>
        </Field>
        <Field id="a-age" label="Age" optional error={e.age}>
          <input id="a-age" name="age" type="number" inputMode="numeric" min={18} max={70} className="field field-narrow" defaultValue={val(state, "age")} {...invalid(state, "age")} />
        </Field>
        <Field id="a-exp" label="Years of experience" error={e.experienceYears}>
          <input id="a-exp" name="experienceYears" type="number" inputMode="numeric" min={0} max={50} className="field field-narrow" placeholder="0 if new" defaultValue={val(state, "experienceYears")} {...invalid(state, "experienceYears")} />
        </Field>
      </div>

      <Field id="a-qual" label="Qualification or training" optional hint="e.g. GNM, ANM, caretaker course, 10th pass" error={e.qualification}>
        <input id="a-qual" name="qualification" className="field" defaultValue={val(state, "qualification")} />
      </Field>

      <ChipGroup name="shifts" legend="Which shifts can you work?" options={jobShifts} selected={state.values?.shifts} error={e.shifts} />
      <ChipGroup name="languages" legend="Languages you speak" options={languageOptions} selected={state.values?.languages} error={e.languages} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="a-city" label="City you live in" error={e.city}>
          <select id="a-city" name="city" className="field" required defaultValue={val(state, "city") ?? ""} {...invalid(state, "city")}>
            <option value="" disabled>
              Choose city
            </option>
            {site.cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field id="a-locality" label="Area / locality" error={e.locality}>
          <input id="a-locality" name="locality" className="field" placeholder="e.g. Kurla, Nerul" required defaultValue={val(state, "locality")} {...invalid(state, "locality")} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="a-salary" label="Expected monthly salary (₹)" optional error={e.expectedSalary}>
          <input id="a-salary" name="expectedSalary" type="number" inputMode="numeric" min={0} className="field field-narrow" placeholder="e.g. 18000" defaultValue={val(state, "expectedSalary")} {...invalid(state, "expectedSalary")} />
        </Field>
        <Field id="a-from" label="Can start from" optional error={e.availableFrom}>
          <input id="a-from" name="availableFrom" type="date" className="field field-narrow" defaultValue={val(state, "availableFrom")} />
        </Field>
      </div>

      <Field id="a-about" label="About your work" optional hint="Past jobs, types of patients you have cared for, cooking style, etc." error={e.about}>
        <textarea id="a-about" name="about" rows={4} className="field" defaultValue={val(state, "about")} />
      </Field>

      <Field id="a-email" label="Email" optional error={e.email}>
        <input id="a-email" name="email" type="email" className="field" autoComplete="email" defaultValue={val(state, "email")} {...invalid(state, "email")} />
      </Field>

      <div>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-1 h-6 w-6 shrink-0 accent-[var(--color-leaf)]" defaultChecked={state.values?.consent === "on"} />
          <span>
            I agree that V Care can store my details and contact me about jobs. See the{" "}
            <Link href="/privacy" className="link">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {e.consent && <p className="field-error">{e.consent[0]}</p>}
      </div>

      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Registering…" : "Register for jobs"}
        </button>
        <p className="mt-2 text-sm text-ink-soft">Registering on this website is free.</p>
      </div>
    </form>
  );
}
