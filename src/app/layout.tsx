import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { MobileBookBar } from "@/components/mobile-book-bar";
import { CursorBubble } from "@/components/cursor-bubble";
import { site } from "@/content/site";
import { businessJsonLd, jsonLd } from "@/lib/seo";
import "./globals.css";

// Fonts stored with the site (SIL Open Font License, see src/fonts/licenses).
// Bricolage Grotesque: headlines. Figtree: body text.
const display = localFont({
  src: [{ path: "../fonts/BricolageGrotesque-Variable.woff2", weight: "500 800", style: "normal" }],
  variable: "--font-bricolage",
  display: "swap",
});
const body = localFont({
  src: [{ path: "../fonts/Figtree-Variable.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Mobile Car Wash at Your Doorstep in ${site.city} | ${site.shortName}`,
    template: `%s | ${site.shortName}`,
  },
  description: `Mobile car wash and detailing at your home or office in ${site.city}. Exterior wash, interior cleaning and deep detailing. Book on WhatsApp in a minute.`,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: "/" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
  ...(site.googleSiteVerification ? { verification: { google: site.googleSiteVerification } } : {}),
};

export const viewport: Viewport = { themeColor: "#0e0e0e", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-volt focus:text-rinse focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <MobileBookBar />
        <CursorBubble />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(businessJsonLd())} />
      </body>
    </html>
  );
}
