import type { Metadata } from "next";
import { Phone } from "lucide-react";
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
      <section className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16">
        <dl className="h-fit divide-y divide-line border-y border-line lg:col-span-5 lg:pr-8">
          <div className="py-4">
            <dt className="font-semibold text-ink">Phone</dt>
            <dd>
              <a href={telLink} className="link link-block gap-2 tabular-nums">
                <Phone size={20} strokeWidth={1.75} aria-hidden="true" /> {site.phoneDisplay}
              </a>
              <span className="block text-sm">{site.hours}</span>
            </dd>
          </div>
          <div className="py-4">
            <dt className="font-semibold text-ink">WhatsApp</dt>
            <dd>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link link-block gap-2 tabular-nums">
                <WhatsAppIcon className="h-5 w-5" /> {site.phoneDisplay}
              </a>
            </dd>
          </div>
          {site.email && (
            <div className="py-4">
              <dt className="font-semibold text-ink">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="link link-block">{site.email}</a>
              </dd>
            </div>
          )}
          <div className="py-4">
            <dt className="font-semibold text-ink">Service areas</dt>
            <dd>{site.cities.join(" and ")}</dd>
          </div>
        </dl>
        <div className="rounded-card border border-line p-4 sm:p-8 lg:col-span-7">
          <h2 className="mb-6 text-h2">Send a request</h2>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
