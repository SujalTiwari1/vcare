"use server";

import { z } from "zod";
import { getDb, schema } from "@/db";
import { bookingSchema, dropEmpty, formToObject, type FormState } from "@/lib/validation";
import { whatsappLink } from "@/lib/site";

const failure = (message: string, values?: FormState["values"], errors?: FormState["errors"]): FormState => ({
  ok: false,
  message,
  values,
  errors,
});

export async function submitBooking(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = formToObject(formData);
  // Honeypot: real people never fill this hidden field
  if (raw.company) return { ok: true, message: "Thank you." };

  const parsed = bookingSchema.safeParse(dropEmpty(raw, ["shift"]));
  if (!parsed.success) {
    return failure("Please fix the highlighted fields.", raw, z.flattenError(parsed.error).fieldErrors);
  }
  const d = parsed.data;

  try {
    await getDb().insert(schema.bookings).values({
      name: d.name,
      phone: d.phone,
      email: d.email ?? null,
      service: d.service,
      shift: d.shift ?? null,
      city: d.city,
      locality: d.locality,
      startDate: d.startDate ?? null,
      details: d.details ?? null,
    });
  } catch (err) {
    console.error("submitBooking failed", err);
    return failure("We couldn't save your request right now. Please call or WhatsApp us instead.", raw);
  }

  const msg = `Hello V Care, I just sent a booking request on your website.\nName: ${d.name}\nService: ${d.service}${
    d.shift ? ` (${d.shift})` : ""
  }\nArea: ${d.locality}, ${d.city}`;

  return {
    ok: true,
    message: `Thank you, ${d.name.split(" ")[0]}. We have your request and will call you on ${d.phone} soon.`,
    whatsapp: whatsappLink(msg),
  };
}
