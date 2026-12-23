import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { telLink, whatsappLink } from "@/lib/site";

const item = "flex min-h-14 flex-col items-center justify-center gap-1 text-sm font-semibold text-ink active:bg-mist";

/** Always-visible contact bar on phones. Hidden by CSS while a form field is focused. */
export function MobileActionBar() {
  return (
    <nav aria-label="Quick contact" className="mobile-bar fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={telLink} className={item}>
        <Phone size={20} strokeWidth={1.75} aria-hidden="true" /> Call
      </a>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={item}>
        <WhatsAppIcon className="h-5 w-5" /> WhatsApp
      </a>
      <Link href="/book" className={item}>
        <CalendarDays size={20} strokeWidth={1.75} aria-hidden="true" /> Book
      </Link>
    </nav>
  );
}
