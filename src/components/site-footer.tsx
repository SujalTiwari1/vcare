import Link from "next/link";
import { Logo } from "./icons";
import { services } from "@/lib/services";
import { site, telLink, whatsappLink } from "@/lib/site";

const link = "link-block underline-offset-[3px] hover:underline active:text-white/70";
const heading = "text-h3 text-white";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-leaf-deep text-white">
      <div className="wrap py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <Link href="/" aria-label={`${site.name} home`} className="inline-block">
              <Logo onDark />
            </Link>
            <p className="mt-4 max-w-[40ch]">{site.tagline}.</p>
            <ul className="mt-4">
              <li>
                <a href={telLink} className={`${link} tabular-nums`}>Call {site.phoneDisplay}</a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${link} tabular-nums`}>WhatsApp {site.phoneDisplay}</a>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
                </li>
              )}
            </ul>
            <p className="mt-2">Hours: {site.hours}</p>
            <p className="mt-2">
              Office: {site.address.locality}, {site.address.city} ({site.address.district.replace("Mumbai ", "")})
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
            <div>
              <h2 className={heading}>Services</h2>
              <ul className="mt-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className={link}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={heading}>V Care</h2>
              <ul className="mt-2">
                <li><Link href="/book" className={link}>Book a service</Link></li>
                <li><Link href="/careers" className={link}>Register for jobs</Link></li>
                <li><Link href="/about" className={link}>About us</Link></li>
                <li><Link href="/contact" className={link}>Contact</Link></li>
                <li><Link href="/privacy" className={link}>Privacy policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-8 border-t border-white/20 pt-6 text-sm text-white/80">
          © {site.name}. Founder: {site.founder}. Serving {site.cities.join(" and ")}.
        </p>
      </div>
    </footer>
  );
}
