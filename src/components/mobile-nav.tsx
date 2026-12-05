"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { site, telLink } from "@/lib/site";

export function MobileNav({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so it closes itself after navigation
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pb-6 pt-2 shadow-lg">
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="border-b border-line/60 py-3 text-lg font-semibold">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 grid gap-3">
            <Link href="/book" className="btn btn-primary w-full">
              Book a service
            </Link>
            <a href={telLink} className="btn btn-outline w-full text-leaf">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
