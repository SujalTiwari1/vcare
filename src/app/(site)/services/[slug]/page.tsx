import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Faq } from "@/components/faq";
import { WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { getService, services } from "@/lib/services";
import { site, telLink, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.metaTitle} | ${site.name}`, description: s.metaDescription, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        title={`${s.name} in ${site.cities.join(" & ")}`}
        intro={s.intro}
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${s.slug}`, label: s.name },
        ]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#book" className="btn btn-primary">
            Book {s.name.toLowerCase()}
          </a>
          <a href={telLink} className="btn btn-outline text-leaf">
            <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
          </a>
          <a
            href={whatsappLink(`Hello V Care, I'm enquiring about ${s.name.toLowerCase()}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-[#25D366] text-white hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-3xl text-ink">What&apos;s included</h2>
          <ul className="mt-5 grid gap-3">
            {s.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-soft">
            Exact duties are agreed with you before the caregiver starts.
          </p>
        </div>
        <div className="grid content-start gap-8">
          <div>
            <h2 className="text-2xl text-ink">Good for</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-soft marker:text-marigold-deep">
              {s.goodFor.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl text-ink">Shifts</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.shifts.map((sh) => (
                <li key={sh} className="rounded-full bg-leaf-tint px-3.5 py-1.5 font-semibold text-leaf-deep">
                  {sh}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="book" className="scroll-mt-24 bg-mist">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 className="text-3xl text-ink">Book {s.name.toLowerCase()}</h2>
            <p className="mb-8 mt-2 text-ink-soft">We&apos;ll call you to understand your needs and confirm.</p>
            <div className="rounded-2xl bg-white p-6 sm:p-8">
              <BookingForm defaultService={s.name} />
            </div>
          </div>
          <div>
            <h2 className="text-3xl text-ink">Questions</h2>
            <div className="mt-6">
              <Faq items={s.faqs} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl text-ink">Other services</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="btn btn-outline text-leaf">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.metaDescription,
          url: `${site.url}/services/${s.slug}`,
          provider: { "@id": `${site.url}/#business` },
          areaServed: site.cities.map((c) => ({ "@type": "City", name: c })),
        }}
      />
    </>
  );
}
