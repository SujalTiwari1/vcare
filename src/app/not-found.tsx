import Link from "next/link";
import { site, telLink } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
    <SiteHeader />
    <main id="main" className="flex-1 text-ink-soft">
    <section className="wrap py-16 lg:py-24">
      <h1 className="text-display">This page doesn&apos;t exist</h1>
      <p className="mt-4 max-w-[65ch]">
        The link may be old or mistyped. Go back to the home page, or call us on{" "}
        <a href={telLink} className="link tabular-nums">
          {site.phoneDisplay}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to home page
        </Link>
        <Link href="/services" className="btn btn-outline">
          See services
        </Link>
      </div>
    </section>
    </main>
    <SiteFooter />
    </>
  );
}
