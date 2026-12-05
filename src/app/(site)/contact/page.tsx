import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { site, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call or WhatsApp ${site.name} on ${site.phoneDisplay} for home care staff in ${site.cities.join(" and ")}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact V Care"
        intro="Call, WhatsApp or send us a message. We'll get back to you about availability."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1fr_1.6fr]">
        <div className="grid h-fit gap-6">
          <a href={telLink} className="flex items-start gap-4 rounded-2xl border border-line p-5 hover:border-leaf">
            <Phone className="mt-1 h-6 w-6 text-leaf" aria-hidden="true" />
            <span>
              <span className="block font-semibold">Call us</span>
              <span className="block font-display text-2xl font-bold text-leaf">{site.phoneDisplay}</span>
              <span className="block text-sm text-ink-soft">{site.hours}</span>
            </span>
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 rounded-2xl border border-line p-5 hover:border-leaf">
            <WhatsAppIcon className="mt-1 h-6 w-6 text-[#1a9e4b]" />
            <span>
              <span className="block font-semibold">WhatsApp</span>
              <span className="block text-ink-soft">Message us on {site.phoneDisplay}</span>
            </span>
          </a>
          {site.email && (
            <a href={`mailto:${site.email}`} className="flex items-start gap-4 rounded-2xl border border-line p-5 hover:border-leaf">
              <Mail className="mt-1 h-6 w-6 text-leaf" aria-hidden="true" />
              <span>
                <span className="block font-semibold">Email</span>
                <span className="block text-ink-soft">{site.email}</span>
              </span>
            </a>
          )}
          <div className="flex items-start gap-4 rounded-2xl bg-mist p-5">
            <MapPin className="mt-1 h-6 w-6 text-marigold-deep" aria-hidden="true" />
            <span>
              <span className="block font-semibold">Service areas</span>
              <span className="block text-ink-soft">{site.cities.join(" and ")}</span>
            </span>
          </div>
        </div>
        <div>
          <h2 className="mb-6 text-3xl text-ink">Send a request</h2>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
