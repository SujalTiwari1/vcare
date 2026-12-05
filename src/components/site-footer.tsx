import Link from "next/link";
import { Logo } from "./icons";
import { services } from "@/lib/services";
import { site, telLink, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-leaf-deep text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-xl bg-white px-3 py-2">
            <Logo />
          </div>
          <p className="mt-4 max-w-sm">
            {site.tagline}. Home care staff for families across {site.cities.join(" and ")}.
          </p>
          <p className="mt-4">
            <a href={telLink} className="font-semibold text-white hover:underline">
              Call {site.phoneDisplay}
            </a>
            <br />
            <a href={whatsappLink()} className="font-semibold text-marigold hover:underline">
              Message us on WhatsApp
            </a>
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg text-white">Services</h2>
          <ul className="mt-3 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg text-white">V Care</h2>
          <ul className="mt-3 space-y-2">
            <li><Link href="/book" className="hover:text-white hover:underline">Book a service</Link></li>
            <li><Link href="/careers" className="hover:text-white hover:underline">Register for a job</Link></li>
            <li><Link href="/about" className="hover:text-white hover:underline">About us</Link></li>
            <li><Link href="/contact" className="hover:text-white hover:underline">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-white hover:underline">Privacy policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-white/60">
          © {site.name}. Serving {site.cities.join(" and ")}.
        </p>
      </div>
    </footer>
  );
}
