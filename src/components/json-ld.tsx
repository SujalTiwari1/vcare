import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: site.shortName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.phoneE164,
    ...(site.email ? { email: site.email } : {}),
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/icon-512.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: `${site.address.locality}, ${site.address.city}`,
      addressRegion: site.address.region,
      addressCountry: "IN",
    },
    founder: { "@type": "Person", name: site.founder },
    areaServed: site.cities.map((c) => ({ "@type": "City", name: c })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Home care services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.short,
          url: `${site.url}/services/${s.slug}`,
        },
      })),
    },
  };
}
