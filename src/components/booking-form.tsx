"use client";

import { useActionState, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitBooking } from "@/app/actions";
import { serviceNames, shiftOptions } from "@/lib/services";
import { site } from "@/lib/site";
import type { FormState } from "@/lib/validation";
import { WhatsAppIcon } from "./icons";
import { Field, FormAlert, Honeypot, invalid, val } from "./form-bits";

const initial: FormState = { ok: false };

export function BookingForm({ defaultService }: { defaultService?: string }) {
  const [state, action, pending] = useActionState(submitBooking, initial);
  // Remount the form to clear it after "Book another"
  const [formKey, setFormKey] = useState(0);
  const [dismissed, setDismissed] = useState<FormState | null>(null);

  if (state.ok && dismissed !== state) {
    return (
      <div role="status" className="rounded-2xl border border-leaf/25 bg-mist p-6 sm:p-8">
        <CheckCircle2 className="h-10 w-10 text-leaf" aria-hidden="true" />
        <h3 className="mt-3 text-2xl">Request sent</h3>
        <p className="mt-2 max-w-prose">{state.message}</p>
        {state.whatsapp && (
          <>
            <p className="mt-4 text-ink-soft">Want a quicker reply? Send the same details on WhatsApp.</p>
            <a href={state.whatsapp} target="_blank" rel="noopener noreferrer" className="btn mt-3 bg-[#25D366] text-white hover:bg-[#1ebe5b]">
              <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
            </a>
          </>
        )}
        <button
          type="button"
          className="mt-5 block font-semibold text-leaf underline underline-offset-4"
          onClick={() => {
            setDismissed(state);
            setFormKey((k) => k + 1);
          }}
        >
          Book another service
        </button>
      </div>
    );
  }

  const e = state.errors ?? {};
  return (
    <form key={formKey} action={action} className="relative grid gap-5" noValidate>
      <Honeypot />
      <FormAlert state={state} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="b-name" label="Your name" error={e.name}>
          <input id="b-name" name="name" className="field" autoComplete="name" required defaultValue={val(state, "name")} {...invalid(state, "name")} />
        </Field>
        <Field id="b-phone" label="Mobile number" error={e.phone}>
          <input id="b-phone" name="phone" type="tel" inputMode="numeric" className="field" autoComplete="tel" placeholder="10-digit number" required defaultValue={val(state, "phone")} {...invalid(state, "phone")} />
        </Field>
      </div>

      <Field id="b-service" label="What do you need?" error={e.service}>
        <select id="b-service" name="service" className="field" required defaultValue={val(state, "service") ?? defaultService ?? ""} {...invalid(state, "service")}>
          <option value="" disabled>
            Choose a service
          </option>
          {serviceNames.map((s) => (
            <option key={s}>{s}</option>
          ))}
          <option>Not sure / general enquiry</option>
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="b-shift" label="Shift" optional error={e.shift}>
          <select id="b-shift" name="shift" className="field" defaultValue={val(state, "shift") ?? ""}>
            <option value="">Choose a shift</option>
            {shiftOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field id="b-start" label="Start date" optional error={e.startDate}>
          <input id="b-start" name="startDate" type="date" className="field" defaultValue={val(state, "startDate")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="b-city" label="City" error={e.city}>
          <select id="b-city" name="city" className="field" required defaultValue={val(state, "city") ?? ""} {...invalid(state, "city")}>
            <option value="" disabled>
              Choose city
            </option>
            {site.cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field id="b-locality" label="Area / locality" error={e.locality}>
          <input id="b-locality" name="locality" className="field" placeholder="e.g. Andheri West, Vashi" autoComplete="address-level3" required defaultValue={val(state, "locality")} {...invalid(state, "locality")} />
        </Field>
      </div>

      <Field id="b-details" label="Tell us about the patient or your requirement" optional error={e.details}>
        <textarea id="b-details" name="details" rows={4} className="field" placeholder="Age, condition, timings, language preference or anything else we should know" defaultValue={val(state, "details")} />
      </Field>

      <Field id="b-email" label="Email" optional error={e.email}>
        <input id="b-email" name="email" type="email" className="field" autoComplete="email" defaultValue={val(state, "email")} {...invalid(state, "email")} />
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary px-7 text-lg" disabled={pending}>
          {pending ? "Sending…" : "Send booking request"}
        </button>
        <p className="text-sm text-ink-soft">We call you back to confirm. No payment needed now.</p>
      </div>
    </form>
  );
}
