import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { JsonLd, businessJsonLd } from "@/components/json-ld";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <JsonLd data={businessJsonLd()} />
      <SiteHeader />
      <main id="main" className="flex-1 text-ink-soft">
        {children}
      </main>
      <SiteFooter />
      <WhatsAppFloat />
      <MobileActionBar />
      {/* room for the mobile action bar */}
      <div className="h-16 md:hidden" aria-hidden="true" />
    </>
  );
}
