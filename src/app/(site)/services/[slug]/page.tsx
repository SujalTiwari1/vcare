import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Phone } from "lucide-react";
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

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<ServiceSkeleton />}>
      <ServiceDetails params={params} />
    </Suspense>
  );
}

function ServiceSkeleton() {
  return (
    <div aria-busy="true">
      <p className="sr-only">Loading service details</p>
      <div className="border-b border-line" aria-hidden="true">
        <div className="wrap pb-8 pt-4 lg:pb-12">
          <div className="h-12 w-64 rounded-md bg-mist" />
          <div className="mt-4 h-24 max-w-3xl rounded-card bg-mist" />
          <div className="mt-4 h-24 max-w-xl rounded-card bg-mist" />
          <div className="mt-8 h-12 w-72 max-w-full rounded-md bg-mist" />
        </div>
      </div>
      <div className="wrap grid gap-6 py-16 lg:grid-cols-12" aria-hidden="true">
        <div className="h-64 rounded-card bg-mist lg:col-span-7" />
        <div className="h-64 rounded-card bg-mist lg:col-span-5" />
      </div>
    </div>
  );
}

async function ServiceDetails({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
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
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#book" className="btn btn-primary">
            Book {s.name.toLowerCase()}
          </a>
          <a href={telLink} className="btn btn-outline tabular-nums">
            <Phone size={20} strokeWidth={1.75} aria-hidden="true" /> Call {site.phoneDisplay}
          </a>
          <a href={whatsappLink(`Hello V Care, I'm enquiring about ${s.name.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
          </a>
        </div>
      </PageHero>

      <section className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className="lg:col-span-7">
          <h2 className="text-h2">What&apos;s included</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {s.includes.map((item) => (
              <li key={item} className="py-3">{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm">Exact duties are agreed with you before the caregiver starts.</p>
        </div>
        <div className="grid content-start gap-8 lg:col-span-5 lg:pl-8">
          <div>
            <h2 className="text-h3">Good for</h2>
            <ul className="mt-3 list-disc space-y-2 pl-4">
              {s.goodFor.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div className="border-t border-line pt-6">
            <h2 className="text-h3">Shifts</h2>
            <ul className="mt-3 space-y-2">
              {s.shifts.map((sh) => (
                <li key={sh}>{sh}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="book" className="scroll-mt-24 bg-mist">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-6 lg:py-24">
          <div className="lg:col-span-7">
            <h2 className="text-h2">Book {s.name.toLowerCase()}</h2>
            <p className="mb-6 mt-3">We&apos;ll call you to understand what you need and confirm.</p>
            <div className="rounded-card border border-line bg-white p-4 sm:p-8">
              <BookingForm defaultService={s.name} />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <h2 className="mb-6 text-h2">Questions</h2>
            <Faq items={s.faqs} />
          </div>
        </div>
      </section>

      <section className="wrap py-8 lg:py-12">
        <h2 className="text-h3">Other services</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="link link-block">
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
