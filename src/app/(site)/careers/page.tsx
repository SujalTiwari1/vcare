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
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1.6fr_1fr]">
        <ApplicationForm />
        <aside className="grid h-fit gap-8">
          <div className="rounded-2xl bg-marigold-tint p-6">
            <h2 className="text-2xl text-ink">Jobs we hire for</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-marigold-deep">
              {allRoles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line p-6">
            <h2 className="text-2xl text-ink">What happens next</h2>
            <p className="mt-2 text-ink-soft">
              Our team looks at your details and calls you when there is a suitable job. Keep your documents ready:
              ID proof, address proof and any certificates.
            </p>
            <p className="mt-4 text-ink-soft">
              Trouble filling the form?{" "}
              <a
                href={whatsappLink("Hello V Care, I am looking for a job. My name is ")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-leaf underline underline-offset-2"
              >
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
