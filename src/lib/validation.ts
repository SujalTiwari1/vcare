import { z } from "zod";
import { allRoles, languageOptions, serviceNames, shiftOptions } from "./services";
import { site } from "./site";

const phone = z
  .string()
  .transform((v) => v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit mobile number"));

const optionalEmail = z
  .string()
  .trim()
  .transform((v) => v || undefined)
  .pipe(z.email("Enter a valid email address").optional());

const optionalDate = z
  .string()
  .trim()
  .transform((v) => v || undefined)
  .pipe(z.iso.date("Pick a valid date").optional());

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters`)
    .transform((v) => v || undefined);

const optionalInt = (min: number, max: number, msg: string) =>
  z
    .string()
    .trim()
    .transform((v) => (v === "" ? undefined : Number(v)))
    .pipe(z.number().int(msg).min(min, msg).max(max, msg).optional());

const city = z.enum(site.cities, "Choose Mumbai or Navi Mumbai");

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone,
  email: optionalEmail,
  service: z.enum([...serviceNames, "Not sure / general enquiry"], "Choose a service"),
  shift: z.enum(shiftOptions, "Choose a shift").optional(),
  city,
  locality: z.string().trim().min(2, "Enter your area or locality").max(80),
  startDate: optionalDate,
  details: optionalText(1000),
});

export const applicantSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  phone,
  email: optionalEmail,
  gender: z.enum(["Female", "Male", "Other"]).optional(),
  age: optionalInt(18, 70, "Age must be between 18 and 70"),
  roles: z.array(z.enum(allRoles)).min(1, "Choose at least one job"),
  experienceYears: z
    .string()
    .trim()
    .transform((v) => Number(v || 0))
    .pipe(z.number().int().min(0, "Enter years of experience").max(50)),
  qualification: optionalText(200),
  shifts: z.array(z.enum(shiftOptions)).min(1, "Choose at least one shift"),
  languages: z.array(z.enum(languageOptions)).min(1, "Choose at least one language"),
  city,
  locality: z.string().trim().min(2, "Enter where you live").max(80),
  expectedSalary: optionalInt(0, 500000, "Enter salary as a number, e.g. 18000"),
  availableFrom: optionalDate,
  about: optionalText(1000),
  consent: z.literal("on", "Please agree so we can contact you about jobs"),
});

export type FormState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string[] | undefined>;
  /** echo back values so the form keeps them after an error */
  values?: Record<string, string | string[]>;
  whatsapp?: string;
};

export function formToObject(fd: FormData, arrays: string[] = []) {
  const out: Record<string, string | string[]> = {};
  for (const [k, v] of fd.entries()) {
    if (k.startsWith("$ACTION") || typeof v !== "string") continue;
    if (arrays.includes(k)) {
      out[k] = [...((out[k] as string[]) ?? []), v];
    } else {
      out[k] = v;
    }
  }
  for (const a of arrays) out[a] ??= [];
  return out;
}

/** Drop empty optional selects so zod treats them as undefined */
export function dropEmpty(obj: Record<string, string | string[]>, keys: string[]) {
  const copy = { ...obj };
  for (const k of keys) if (copy[k] === "") delete copy[k];
  return copy;
}
