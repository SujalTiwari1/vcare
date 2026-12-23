import Link from "next/link";
import { Logo } from "./icons";
import { services } from "@/lib/services";
import { areaGroups, nearbyAreasNote, site, telLink, whatsappLink } from "@/lib/site";

const link = "link-block underline-offset-[3px] hover:underline active:text-white/70";
const heading = "text-h3 text-white";

// Only V Care can supply these. Shown in development, never to visitors.
const todos = ["Registered business name", "Office address", "Founder name", "GST / registration number"];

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

        <div className="mt-8 border-t border-white/20 pt-6">
          <h2 className={heading}>Areas we cover</h2>
          <dl className="mt-3 grid gap-2 text-sm">
            {areaGroups.map((g) => (
              <div key={g.label} className="lg:flex lg:gap-4">
                <dt className="font-semibold lg:w-32 lg:shrink-0">{g.label}</dt>
                <dd className="text-white/80">{g.localities.join(", ")} {nearbyAreasNote}</dd>
              </div>
            ))}
          </dl>
        </div>

        {process.env.NODE_ENV !== "production" && (
          <ul className="mt-6 grid gap-2 rounded-card border border-dashed border-marigold p-4 text-sm text-marigold">
            {todos.map((t) => (
              <li key={t}>TODO: {t}</li>
            ))}
          </ul>
        )}

        <p className="mt-8 border-t border-white/20 pt-6 text-sm text-white/80">
          © {site.name}. Serving {site.cities.join(" and ")}.
        </p>
      </div>
    </footer>
  );
}
