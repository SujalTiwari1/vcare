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
        intro={`${site.name} helps families in ${site.cities.join(" and ")} find trusted help at home: nursing and patient care, elderly care, baby care, domestic help and home sample collection.`}
        crumbs={[{ href: "/about", label: "About" }]}
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="prose-vcare max-w-2xl text-lg">
          {/* TODO: replace with the founders' own story — when V Care started, who runs it, why. */}
          <p>
            When someone in the family is unwell, ageing or newly born, the whole household changes. Finding a
            reliable person to help at home is one of the hardest parts.
          </p>
          <p>
            V Care exists to make that easier. We work with nurses, caretakers, japa maids, nannies, maids and cooks,
            and connect them with families who need them, so care can happen where people are most comfortable: at
            home.
          </p>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border-t-[3px] border-marigold pt-5">
              <h2 className="text-2xl text-ink">{v.title}</h2>
              <p className="mt-2 text-ink-soft">{v.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/book" className="btn btn-primary">
            Book a service
          </Link>
          <Link href="/careers" className="btn btn-outline text-leaf">
            Work with us
          </Link>
        </div>
      </section>
    </>
  );
}
