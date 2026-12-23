import { WhatsAppIcon } from "./icons";
import { whatsappLink } from "@/lib/site";

/** The only element on the site with a shadow: it floats over the page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with V Care on WhatsApp"
      className="btn btn-outline fixed bottom-6 right-6 z-50 !hidden shadow-[0_4px_16px_rgb(0_0_0/0.16)] md:!inline-flex"
    >
      <WhatsAppIcon className="h-5 w-5" /> WhatsApp
    </a>
  );
}
