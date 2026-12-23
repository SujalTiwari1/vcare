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
    <section className="border-b border-line">
      <div className="wrap pb-8 pt-4 lg:pb-12">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap items-center gap-x-2">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === all.length - 1 ? (
                  <span aria-current="page">{c.label}</span>
                ) : (
                  <Link href={c.href} className="link link-block">
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-4 max-w-3xl text-display">{title}</h1>
        {intro && <p className="mt-4 max-w-[65ch]">{intro}</p>}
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
