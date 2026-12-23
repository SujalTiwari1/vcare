export const site = {
  name: "V Care Health Services",
  shortName: "V Care",
  tagline: "Compassionate care at your doorstep",
  description:
    "Trained nurses, patient caretakers, elderly care, baby care, maids and cooks for homes in Mumbai and Navi Mumbai. Call or WhatsApp V Care Health Services to book.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phone: "8976736521",
  phoneDisplay: "+91 89767 36521",
  phoneE164: "+918976736521",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  hours: "Every day, 8 am – 9 pm",
  cities: ["Mumbai", "Navi Mumbai"],
} as const;

export function whatsappLink(message?: string) {
  const text = message ?? "Hello V Care, I would like to enquire about your home care services.";
  return `https://wa.me/91${site.phone}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${site.phoneE164}`;

/**
 * Where we work, grouped by Mumbai railway line (single source for the homepage, footer and future pages).
 * `site.cities` stays the list used by form validation and JSON-LD.
 */
export const areaGroups = [
  { label: "Western line", localities: ["Bandra", "Santacruz", "Vile Parle", "Andheri", "Goregaon", "Malad", "Kandivali", "Borivali"] },
  { label: "Central line", localities: ["Dadar", "Kurla", "Ghatkopar", "Mulund"] },
  { label: "Harbour line", localities: ["Chembur"] },
  { label: "Navi Mumbai", localities: ["Vashi", "Sanpada", "Nerul", "Seawoods", "Belapur", "Kharghar", "Panvel", "Airoli", "Ghansoli", "Kopar Khairane"] },
  { label: "Also in Mumbai", localities: ["Colaba", "Worli", "Powai"] },
] as const;

export const nearbyAreasNote = "and nearby areas";
