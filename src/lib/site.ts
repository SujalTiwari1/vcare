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
  founder: "Vidya Sharma",
  address: { locality: "Ghatkopar East", city: "Mumbai", district: "Mumbai Suburban", region: "Maharashtra" },
  cities: ["Mumbai", "Navi Mumbai"],
} as const;

export function whatsappLink(message?: string) {
  const text = message ?? "Hello V Care, I would like to enquire about your home care services.";
  return `https://wa.me/91${site.phone}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${site.phoneE164}`;
