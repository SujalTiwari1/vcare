import type { Metadata } from "next";
import { ApplicationForm } from "@/components/application-form";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { allRoles } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jobs for Nurses, Caretakers, Maids & Cooks in Mumbai",
  description:
    "Register with V Care Health Services for home care jobs in Mumbai and Navi Mumbai: nurses, patient caretakers, elderly care, japa maids, nannies, maids and cooks.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Jobs in home care"
        intro={`Register once and we'll call you when a family near you needs someone with your skills. Work across ${site.cities.join(" and ")}.`}
        crumbs={[{ href: "/careers", label: "Jobs at V Care" }]}
      />
      <section className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16">
        <div className="rounded-card border border-line p-4 sm:p-8 lg:col-span-7">
          <ApplicationForm />
        </div>
        <aside className="grid h-fit gap-8 lg:col-span-5 lg:pl-8">
          <div>
            <h2 className="text-h3">Jobs we hire for</h2>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {allRoles.map((r) => (
                <li key={r} className="py-2">{r}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-h3">What happens next</h2>
            <p className="mt-2">
              We look at your details and call you when there is a suitable job. Keep your ID proof, address proof and any
              certificates ready.
            </p>
            <p className="mt-4">
              Trouble filling in the form?{" "}
              <a href={whatsappLink("Hello V Care, I am looking for a job. My name is ")} target="_blank" rel="noopener noreferrer" className="link">
                Send us your details on WhatsApp
              </a>
              .
            </p>
          </div>
        </aside>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Jobs in home care",
          description: "Register for home care jobs with V Care Health Services.",
          url: `${site.url}/careers`,
          about: allRoles.map((r) => ({ "@type": "Occupation", name: r })),
        }}
      />
    </>
  );
}
