import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} arranges nurses, caretakers and domestic staff for families in ${site.cities.join(" and ")}.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "The right person for the role",
    body: "A nurse for medical needs, a caretaker for daily support, a cook who knows your food. We ask the questions that help us match well.",
  },
  {
    title: "Checks that fit the job",
    body: "We select and verify staff as applicable to the role, and we're open with you about what's been checked.",
  },
  {
    title: "Someone to call",
    body: "Care at home doesn't end on day one. If something isn't working, you can call us and we'll help.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About V Care"
        intro={`We send nurses, caretakers, japa maids, nannies, maids and cooks to homes in ${site.cities.join(" and ")}.`}
        crumbs={[{ href: "/about", label: "About" }]}
      />
      <section className="wrap grid gap-12 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16">
        <div className="prose-vcare max-w-[65ch] lg:col-span-5 lg:pr-8">
          {/* TODO: replace with the founders' own story — when V Care started, who runs it, why. */}
          <p>
            Tell us who needs help, your area and the timings. We suggest someone for a 12-hour, 24-hour or live-in shift.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="btn btn-primary">
              Book a service
            </Link>
            <Link href="/careers" className="btn btn-outline">
              Register for jobs
            </Link>
          </div>
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-7">
          {values.map((v) => (
            <div key={v.title} className="py-6">
              <h2 className="text-h3">{v.title}</h2>
              <p className="mt-2 max-w-[65ch]">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
