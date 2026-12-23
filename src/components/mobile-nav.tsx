"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { site, telLink } from "@/lib/site";

type NavLink = { href: string; label: string };

const square = "inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-md border border-line text-ink hover:border-leaf active:bg-mist";
const row = "flex min-h-12 items-center border-b border-line underline-offset-[3px] hover:underline active:bg-mist";

export function MobileNav({ links, services }: { links: NavLink[]; services: NavLink[] }) {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so it closes itself after navigation
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <a href={telLink} aria-label={`Call ${site.phoneDisplay}`} className={square}>
        <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
      </a>
      <button
        type="button"
        className={square}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        {open ? <X size={20} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.75} aria-hidden="true" />}
      </button>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white px-6 pb-6 pt-2 text-ink">
          <nav aria-label="Mobile" className="flex flex-col">
            <Link href="/services" className={`${row} font-semibold`}>All services</Link>
            {services.map((l) => (
              <Link key={l.href} href={l.href} className={`${row} pl-4`}>
                {l.label}
              </Link>
            ))}
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`${row} font-semibold`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 grid gap-3">
            <Link href="/book" className="btn btn-primary">
              Book a service
            </Link>
            <a href={telLink} className="btn btn-outline tabular-nums">
              <Phone size={20} strokeWidth={1.75} aria-hidden="true" /> Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
