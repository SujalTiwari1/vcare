import Link from "next/link";
import { site, telLink } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
    <SiteHeader />
    <main id="main" className="flex-1">
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-5xl text-leaf-deep">This page doesn&apos;t exist</h1>
      <p className="mt-4 text-lg text-ink-soft">
        The link may be old or mistyped. Go back to the home page, or call us on{" "}
        <a href={telLink} className="font-semibold text-leaf">
          {site.phoneDisplay}
        </a>
        .
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Go to home page
        </Link>
        <Link href="/services" className="btn btn-outline text-leaf">
          See services
        </Link>
      </div>
    </section>
    </main>
    <SiteFooter />
    </>
  );
}
