import Link from "next/link";
import { Phone } from "lucide-react";
import { Logo } from "./icons";
import { MobileNav } from "./mobile-nav";
import { ServicesMenu } from "./services-menu";
import { services } from "@/lib/services";
import { site, telLink } from "@/lib/site";

export const navLinks = [
  { href: "/careers", label: "Jobs at V Care" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const items = services.map((s) => ({ href: `/services/${s.slug}`, label: s.name }));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 whitespace-nowrap lg:flex">
          <ServicesMenu services={items} />
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="link-block font-semibold text-ink underline-offset-[3px] hover:text-leaf hover:underline active:text-leaf-deep">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 whitespace-nowrap lg:flex">
          <a href={telLink} className="link-block gap-2 font-semibold tabular-nums text-ink underline-offset-[3px] hover:text-leaf hover:underline">
            <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Link href="/book" className="btn btn-primary">
            Book a service
          </Link>
        </div>
        <MobileNav links={navLinks} services={items} />
      </div>
    </header>
  );
}
