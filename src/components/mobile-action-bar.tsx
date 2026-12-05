import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { telLink, whatsappLink } from "@/lib/site";

/** Always-visible contact bar on phones, where most families and job seekers browse. */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a href={telLink} className="flex flex-col items-center gap-0.5 py-2.5 text-sm font-semibold text-leaf">
        <Phone className="h-5 w-5" aria-hidden="true" /> Call
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 py-2.5 text-sm font-semibold text-[#1a9e4b]"
      >
        <WhatsAppIcon className="h-5 w-5" /> WhatsApp
      </a>
      <Link href="/book" className="flex flex-col items-center justify-center bg-leaf py-2.5 text-sm font-semibold text-white">
        Book a service
      </Link>
    </nav>
  );
}
