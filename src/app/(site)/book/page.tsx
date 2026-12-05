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
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1.6fr_1fr]">
        <BookingForm />
        <aside className="h-fit rounded-2xl bg-mist p-6">
          <h2 className="text-2xl text-ink">Need someone urgently?</h2>
          <p className="mt-2 text-ink-soft">Calling is the fastest way to reach us.</p>
          <div className="mt-5 grid gap-3">
            <a href={telLink} className="btn btn-primary w-full">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.phoneDisplay}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#25D366] text-white hover:bg-[#1ebe5b]">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}
