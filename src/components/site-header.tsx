import Link from "next/link";
import { Phone } from "lucide-react";
import { Logo } from "./icons";
import { MobileNav } from "./mobile-nav";
import { site, telLink } from "@/lib/site";

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/careers", label: "Jobs at V Care" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="font-semibold text-ink hover:text-leaf">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href={telLink} className="inline-flex items-center gap-1.5 font-semibold text-leaf">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Link href="/book" className="btn btn-primary">
            Book a service
          </Link>
        </div>
        <MobileNav links={navLinks} />
      </div>
    </header>
  );
}
