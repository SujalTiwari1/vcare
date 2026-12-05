import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "./json-ld";
import { site } from "@/lib/site";

export function PageHero({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  crumbs: { href: string; label: string }[];
  children?: ReactNode;
}) {
  const all = [{ href: "/", label: "Home" }, ...crumbs];
  return (
    <section className="border-b border-line bg-mist">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:pb-14">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
          <ol className="flex flex-wrap gap-1.5">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === all.length - 1 ? (
                  <span aria-current="page">{c.label}</span>
                ) : (
                  <Link href={c.href} className="hover:text-leaf hover:underline">
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-6 max-w-3xl text-[clamp(2.2rem,1.6rem+2.4vw,3.4rem)] text-leaf-deep">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-xl text-ink-soft">{intro}</p>}
        {children}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
    </section>
  );
}
