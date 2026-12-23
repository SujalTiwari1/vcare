import Link from "next/link";
import { Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Faq } from "@/components/faq";
import { Toran, WhatsAppIcon } from "@/components/icons";
import { PhotoSlot } from "@/components/photo-slot";
import { ServiceList } from "@/components/service-list";
import { Testimonials } from "@/components/testimonials";
import { photos } from "@/lib/photos";
import { allRoles, services } from "@/lib/services";
import { site, telLink, whatsappLink } from "@/lib/site";

/** "Who needs care?" tiles: each goes to its service page. */
const picker = [
  { label: "My parent", hint: "Elderly or bedridden care", slug: "elderly-bedridden-care" },
  { label: "A patient at home", hint: "Nursing and patient care", slug: "nursing-patient-care" },
  { label: "My baby", hint: "Japa maid or nanny", slug: "baby-care-nanny" },
  { label: "Help at home", hint: "Maid, cook or all-rounder", slug: "maid-cook-domestic-help" },
  { label: "Lab test at home", hint: "Sample collected at your door", slug: "home-lab-sample-collection" },
];

const why = [
  { title: "The right person for the job.", body: "A nurse for injections and dressings, a caretaker for daily help, a cook who knows your food." },
  { title: "Checked for the role.", body: "We select and verify staff as applicable to the role, and tell you what has been checked." },
  { title: "Shifts that fit your home.", body: "12-hour day, 12-hour night or 24-hour live-in, and part-time for maids and cooks." },
  { title: "Call us after they start.", body: "If something isn't working, phone or WhatsApp us and we'll help sort it out." },
];

const steps = [
  { title: "Tell us what you need", body: "Call, WhatsApp or fill in the form. Say who needs help, your area and the timings." },
  { title: "We suggest someone", body: "We pick people with experience for the role, with checks as applicable to the role." },
  { title: "Meet and confirm", body: "Speak to the caregiver, ask your questions, and agree the start date, duties and charges." },
  { title: "Work starts at home", body: "We keep in touch. If something isn't right, tell us." },
];

const homeFaqs = [
  {
    q: "Which areas do you serve?",
    a: `${site.cities.join(" and ")}. Tell us your locality when you book and we'll confirm who is available nearby.`,
  },
  {
    q: "Can I get someone for 24 hours?",
    a: "Yes. For nursing, patient care, elderly care, baby care and house help we can arrange a 12-hour day, 12-hour night or 24-hour live-in person.",
  },
  {
    q: "Are your staff verified?",
    a: "We select staff for each role and verify them as applicable to the role. Ask us what has been checked for the person we suggest.",
  },
  {
    q: "How do I pay?",
    a: "We tell you the charges and payment terms on the phone before you confirm. Sending a booking request costs nothing.",
  },
];

const main = "wrap py-16 lg:py-24";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-h">
        <Toran className="toran pointer-events-none absolute inset-x-0 top-0 h-12 w-full sm:h-16" />
        <div className="wrap grid gap-6 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:pb-24 lg:pt-24">
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <h1 id="hero-h" className="text-display">
              Care for your family, <span className="block">at your doorstep.</span>
            </h1>
            <p className="mt-4 max-w-[48ch]">Nurses, caretakers, nannies, maids and cooks for homes in {site.cities.join(" and ")}.</p>
          </div>

          <PhotoSlot
            photo={photos.hero}
            priority
            sizes="(min-width: 1200px) 460px, (min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] max-h-48 w-full sm:max-h-64 self-start lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:aspect-[4/5] lg:max-h-none"
          />

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <h2 className="font-sans text-base font-semibold">Who needs care?</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {picker.map((p) => (
                <li key={p.slug} className="last:col-span-2">
                  <Link href={`/services/${p.slug}`} className="group block h-full rounded-card border border-line px-4 py-3 hover:border-leaf active:bg-mist">
                    <span className="block font-semibold leading-snug text-ink underline-offset-[3px] group-hover:underline">{p.label}</span>
                    <span className="mt-1 block text-sm leading-snug">{p.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={telLink} className="btn btn-primary tabular-nums">
                <Phone size={20} strokeWidth={1.75} aria-hidden="true" /> Call {site.phoneDisplay}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Two paths: one strip */}
      <section className="border-y border-line" aria-label="Book care or find work">
        <div className="wrap grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="py-8 md:pr-8 lg:py-12">
            <h2 className="text-h3">Need care at home?</h2>
            <p className="mb-4 mt-2">Send us the details and we&apos;ll call you to confirm.</p>
            <Link href="/book" className="btn btn-primary">Book a service</Link>
          </div>
          <div className="py-8 md:pl-8 lg:py-12">
            <h2 className="text-h3">Looking for work?</h2>
            <p className="mb-4 mt-2">Register once. We call when there is a job near you.</p>
            <Link href="/careers" className="btn btn-outline">Register for jobs</Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={main} aria-labelledby="services-h">
        <h2 id="services-h" className="mb-8 text-h2">Home care services</h2>
        <ServiceList services={services} />
      </section>

      {/* Why V Care */}
      <section className="bg-mist" aria-labelledby="why-h">
        <div className={`${main} grid gap-8 lg:grid-cols-12 lg:gap-6`}>
          <PhotoSlot photo={photos.why} sizes="(min-width: 1200px) 460px, (min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] w-full max-w-md self-start lg:col-span-5 lg:max-w-none" />
          <div className="lg:col-span-7 lg:pl-8">
            <h2 id="why-h" className="text-h2">Why families choose V Care</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {why.map((w) => (
                <li key={w.title} className="max-w-[65ch] py-4">
                  <strong className="font-semibold text-ink">{w.title}</strong> {w.body}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How booking works: a real sequence, so numbered */}
      <section className="wrap py-12 lg:py-16" aria-labelledby="how-h">
        <h2 id="how-h" className="text-h2">How booking works</h2>
        <ol className="mt-8 grid lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-l border-line pb-6 pl-4 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-4">
              <h3 className="text-h3">
                <span className="mr-2 tabular-nums text-leaf">{i + 1}.</span>
                {s.title}
              </h3>
              <p className="mt-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Where we work */}
      <section className="border-t border-line" aria-labelledby="areas-h">
        <div className={main}>
          <h2 id="areas-h" className="text-h2">Where we work</h2>
          <p className="mt-3 max-w-[65ch] text-lg">
            We provide home care all over {site.cities.join(" and ")}. Tell us your area when you book and we will send
            someone who can reach you.
          </p>
          <a href={whatsappLink("Hello V Care, I would like care at home in ")} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block">
            Not sure we reach you? Ask us on WhatsApp
          </a>
        </div>
      </section>

      {/* Jobs */}
      <section className="on-dark bg-leaf-deep text-white" aria-labelledby="jobs-h">
        <div className={`${main} grid items-center gap-8 lg:grid-cols-12 lg:gap-6`}>
          <PhotoSlot photo={photos.jobs} sizes="(min-width: 1200px) 460px, (min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] w-full max-w-md lg:col-span-5 lg:max-w-none" />
          <div className="lg:col-span-7 lg:pl-8">
            <h2 id="jobs-h" className="text-h2">Looking for work in home care?</h2>
            <p className="mt-4 max-w-[65ch]">We register these jobs: {allRoles.join(", ")}.</p>
            <p className="mt-4 max-w-[65ch]">Registering on this website is free.</p>
            <Link href="/careers" className="btn btn-light mt-8">Register for jobs</Link>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Booking form + FAQ */}
      <section id="book" className="scroll-mt-24 bg-mist" aria-labelledby="book-h">
        <div className={`${main} grid gap-12 lg:grid-cols-12 lg:gap-6`}>
          <div className="lg:col-span-7">
            <h2 id="book-h" className="text-h2">Book a service</h2>
            <p className="mb-6 mt-3">We&apos;ll call you to confirm the details.</p>
            <div className="rounded-card border border-line bg-white p-4 sm:p-8">
              <BookingForm />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <h2 className="mb-6 text-h2">Common questions</h2>
            <Faq items={homeFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
