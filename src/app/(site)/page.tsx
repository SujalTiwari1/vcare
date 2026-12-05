import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Faq } from "@/components/faq";
import { Toran, WhatsAppIcon } from "@/components/icons";
import { ServiceIcon } from "@/components/service-icon";
import { services } from "@/lib/services";
import { site, telLink, whatsappLink } from "@/lib/site";

const steps = [
  { title: "Tell us what you need", body: "Call, WhatsApp or fill the form. We ask about the patient or your home, the timings and your preferences." },
  { title: "We suggest suitable staff", body: "We shortlist people with the right experience for the role, with checks as applicable to the role." },
  { title: "Meet and confirm", body: "Speak to the caregiver, ask your questions and confirm the start date and terms." },
  { title: "Care begins at home", body: "We stay in touch. If something isn't working, tell us and we'll help sort it out." },
];

const homeFaqs = [
  {
    q: "Which areas do you serve?",
    a: `We provide staff across ${site.cities.join(" and ")}. Tell us your locality when you book and we will confirm availability.`,
  },
  {
    q: "Can I get someone for 24 hours?",
    a: "Yes. For nursing, patient care, elderly care, baby care and domestic help we can arrange 12-hour day, 12-hour night or 24-hour live-in staff.",
  },
  {
    q: "Are your staff verified?",
    a: "We select staff for each role and carry out verification as applicable to the role. Ask us about the checks for the person we suggest.",
  },
  {
    q: "How do I pay?",
    a: "We share the charges and payment terms on the call before you confirm. You don't pay anything to send a booking request.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-mist">
        <Toran className="toran pointer-events-none absolute inset-x-0 top-0 h-[96px] w-full sm:h-[130px]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-32 sm:pt-40 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:pb-20">
          <div>
            <h1 className="text-display text-leaf-deep">
              Care for your family, <span className="block">at your doorstep.</span>
            </h1>
            <p className="mt-5 max-w-xl text-xl text-ink-soft">
              Nurses, patient caretakers, elderly care, baby care, maids and cooks for homes in{" "}
              {site.cities.join(" and ")}.
            </p>

            <h2 className="mt-9 font-sans text-base font-semibold text-ink">What do you need help with?</h2>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}#book`}
                    className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-leaf/30 bg-white px-4 py-2.5 font-semibold text-leaf-deep hover:border-leaf hover:bg-leaf hover:text-white"
                  >
                    <ServiceIcon slug={s.slug} className="h-[18px] w-[18px]" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-3xl bg-white p-6 shadow-[0_1px_0_var(--color-line),0_18px_40px_-20px_rgb(20_63_49/0.35)] sm:p-7">
            <p className="font-display text-2xl font-bold text-ink">Talk to us now</p>
            <p className="mt-1 text-ink-soft">Tell us about the patient or your home. We&apos;ll suggest the right person.</p>
            <div className="mt-5 grid gap-3">
              <a href={telLink} className="btn btn-primary w-full text-lg">
                <Phone className="h-5 w-5" aria-hidden="true" /> Call {site.phoneDisplay}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#25D366] text-lg text-white hover:bg-[#1ebe5b]">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
              </a>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-ink-soft">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold-deep" aria-hidden="true" />
              Serving all of {site.cities.join(" and ")}
            </p>
          </aside>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-20" aria-labelledby="services-h">
        <div className="max-w-2xl">
          <h2 id="services-h" className="text-4xl text-ink">Home care services</h2>
          <p className="mt-3 text-lg text-ink-soft">
            Choose a service to see what&apos;s included, the shifts available and how to book.
          </p>
        </div>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} className="border-t border-line">
              <Link href={`/services/${s.slug}`} className="group flex gap-5 py-6">
                <span className="mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-marigold-tint text-marigold-deep">
                  <ServiceIcon slug={s.slug} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-display text-2xl font-bold text-ink group-hover:text-leaf">{s.name}</span>
                  <span className="mt-1 block text-ink-soft">{s.short}</span>
                  <span className="mt-2 block text-sm font-semibold text-leaf">{s.shifts.join(" / ")}</span>
                </span>
              </Link>
            </li>
          ))}
          <li className="border-t border-line py-6 md:pl-[68px]">
            <p className="font-display text-2xl font-bold text-ink">Not sure what you need?</p>
            <p className="mt-1 text-ink-soft">Describe the situation and we&apos;ll help you decide.</p>
            <a href={telLink} className="mt-2 inline-block font-semibold text-leaf underline underline-offset-4">
              Call {site.phoneDisplay}
            </a>
          </li>
        </ul>
      </section>

      {/* How it works — a real sequence, so numbered */}
      <section className="bg-leaf-deep text-white" aria-labelledby="how-h">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 id="how-h" className="text-4xl">How booking works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="font-display text-5xl font-bold text-marigold">{i + 1}</span>
                <h3 className="mt-2 text-xl">{s.title}</h3>
                <p className="mt-2 text-white/75">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Areas */}
      <section className="mx-auto max-w-6xl px-5 py-20" aria-labelledby="areas-h">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="areas-h" className="text-4xl text-ink">Where we work</h2>
            <p className="mt-3 text-lg text-ink-soft">
              Home care across {site.cities.join(" and ")}. Don&apos;t see your area? Ask us.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {Object.entries(site.areas).map(([city, areas]) => (
              <div key={city}>
                <h3 className="text-2xl text-leaf">{city}</h3>
                <p className="mt-2 leading-8 text-ink-soft">{areas.join(", ")} and nearby</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job seekers */}
      <section className="bg-marigold-tint" aria-labelledby="jobs-h">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 id="jobs-h" className="text-4xl text-ink">Looking for work in home care?</h2>
            <p className="mt-3 text-lg text-ink">
              Nurses, caretakers, japa maids, nannies, maids and cooks: register with V Care and we&apos;ll call you
              when there&apos;s a job near you.
            </p>
          </div>
          <Link href="/careers" className="btn btn-primary shrink-0 px-7 text-lg">
            Register for jobs
          </Link>
        </div>
      </section>

      {/* Book + FAQ */}
      <section id="book" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20" aria-labelledby="book-h">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 id="book-h" className="text-4xl text-ink">Book a service</h2>
            <p className="mb-8 mt-3 text-lg text-ink-soft">Takes about two minutes. We&apos;ll call you to confirm the details.</p>
            <BookingForm />
          </div>
          <div>
            <h2 className="text-3xl text-ink">Common questions</h2>
            <div className="mt-6">
              <Faq items={homeFaqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
