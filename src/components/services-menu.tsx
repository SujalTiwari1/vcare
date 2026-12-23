"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

/** Disclosure dropdown (not hover-only): click / Enter / Space to open, Escape, outside click or navigation to close. */
export function ServicesMenu({ services }: { services: { href: string; label: string }[] }) {
  const pathname = usePathname();
  // Remember which page it was opened on, so it closes itself after navigation
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpenOn(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={box}
      className="relative"
      onBlur={(e) => {
        if (!box.current?.contains(e.relatedTarget as Node | null)) setOpenOn(null);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpenOn(open ? null : pathname)}
        className="link-block cursor-pointer gap-1 font-semibold text-ink hover:text-leaf active:text-leaf-deep"
      >
        Services
        <ChevronDown size={20} strokeWidth={1.75} className={open ? "rotate-180" : ""} aria-hidden="true" />
      </button>
      {open && (
        <ul id="services-menu" className="absolute left-0 top-full z-50 mt-2 w-72 divide-y divide-line rounded-card border border-line bg-white text-ink">
          {[{ href: "/services", label: "All services" }, ...services].map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="flex min-h-12 items-center px-4 underline-offset-[3px] hover:text-leaf hover:underline active:bg-mist">
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
