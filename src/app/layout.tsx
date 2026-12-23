import type { Metadata, Viewport } from "next";
import "@fontsource/anek-latin/latin-600.css";
import "@fontsource/anek-latin/latin-700.css";
import "@fontsource/mukta/latin-400.css";
import "@fontsource/mukta/latin-600.css";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Home Nursing, Patient Care, Maids & Cooks in Mumbai`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "home nursing Mumbai",
    "patient care at home Mumbai",
    "elderly care Mumbai",
    "bedridden patient care",
    "japa maid Mumbai",
    "nanny services Mumbai",
    "maid services Navi Mumbai",
    "cook services Mumbai",
    "home sample collection Mumbai",
    "caretaker jobs Mumbai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: "/",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#1e5b47",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
