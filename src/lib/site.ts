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
  // Localities shown on the site and used for local SEO. Edit freely.
  areas: {
    Mumbai: [
      "Andheri", "Bandra", "Borivali", "Chembur", "Dadar", "Ghatkopar",
      "Goregaon", "Kandivali", "Kurla", "Malad", "Mulund", "Powai",
      "Santacruz", "Vile Parle", "Worli", "Colaba",
    ],
    "Navi Mumbai": [
      "Vashi", "Nerul", "Belapur", "Kharghar", "Airoli", "Ghansoli",
      "Sanpada", "Seawoods", "Kopar Khairane", "Panvel",
    ],
  } as Record<string, string[]>,
} as const;

export function whatsappLink(message?: string) {
  const text = message ?? "Hello V Care, I would like to enquire about your home care services.";
  return `https://wa.me/91${site.phone}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${site.phoneE164}`;
