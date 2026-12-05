import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ServiceIcon } from "@/components/service-icon";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home Care Services in Mumbai & Navi Mumbai",
  description:
    "Home nursing, patient care, elderly and bedridden care, japa maids and nannies, maids and cooks, and home lab sample collection in Mumbai and Navi Mumbai.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Home care services"
        intro={`Everything V Care can arrange for your home in ${site.cities.join(" and ")}.`}
        crumbs={[{ href: "/services", label: "Services" }]}
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <ul className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} className="rounded-2xl border border-line p-7">
              <ServiceIcon slug={s.slug} className="h-8 w-8 text-marigold-deep" />
              <h2 className="mt-4 text-3xl text-ink">
                <Link href={`/services/${s.slug}`} className="hover:text-leaf">
                  {s.name}
                </Link>
              </h2>
              <p className="mt-2 text-ink-soft">{s.short}</p>
              <p className="mt-3 text-sm font-semibold text-leaf">Shifts: {s.shifts.join(", ")}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/services/${s.slug}`} className="btn btn-outline text-leaf">
                  See details
                </Link>
                <Link href={`/services/${s.slug}#book`} className="btn btn-primary">
                  Book this
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
