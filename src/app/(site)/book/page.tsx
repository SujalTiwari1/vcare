import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { site, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book Home Care Staff",
  description: `Book a nurse, patient caretaker, elderly care attendant, japa maid, nanny, maid or cook in ${site.cities.join(" or ")}.`,
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <PageHero
        title="Book a service"
        intro="Fill in the form and we'll call you to confirm. Prefer to talk? Call or WhatsApp us."
        crumbs={[{ href: "/book", label: "Book a service" }]}
      />
      <section className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16">
        <div className="rounded-card border border-line p-4 sm:p-8 lg:col-span-7">
          <BookingForm />
        </div>
        <aside className="h-fit lg:col-span-5 lg:pl-8">
          <h2 className="text-h3">Need someone urgently?</h2>
          <p className="mt-2">Calling is the quickest way to reach us.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={telLink} className="btn btn-outline tabular-nums">
              <Phone size={20} strokeWidth={1.75} aria-hidden="true" /> Call {site.phoneDisplay}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}
