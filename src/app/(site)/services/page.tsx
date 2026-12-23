import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServiceList } from "@/components/service-list";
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
      <section className="wrap py-12 lg:py-16">
        <ServiceList services={services} headingLevel="h2" />
      </section>
    </>
  );
}
