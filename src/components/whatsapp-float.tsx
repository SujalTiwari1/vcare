import { WhatsAppIcon } from "./icons";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with V Care on WhatsApp"
      className="fixed bottom-5 right-5 z-50 hidden md:inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgb(0_0_0/0.2)] hover:bg-[#1ebe5b]"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
