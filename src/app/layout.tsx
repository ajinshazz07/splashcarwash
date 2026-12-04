import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { MobileBookBar } from "@/components/mobile-book-bar";
import { CursorBubble } from "@/components/cursor-bubble";
import { about, site } from "@/content/site";
import "./globals.css";

// Archivo (SIL Open Font License, see src/fonts/OFL.txt), stored with the
// site: variable weight 400-800 and width 100-125%, Latin characters and ₹.
const archivo = localFont({
  src: [
    { path: "../fonts/Archivo-Variable.woff2", weight: "400 800", style: "normal" },
  ],
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Mobile car wash at your doorstep in ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: `Mobile car wash and detailing at your home or office in ${site.city}. Exterior wash, interior cleaning and deep detailing. Book on WhatsApp in a minute.`,
  keywords: ["mobile car wash near me", "car wash at home", "doorstep car wash", "car detailing", `car wash ${site.city}`],
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#102431", viewportFit: "cover" };

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  areaServed: site.serviceAreas.map((a) => ({ "@type": "Place", name: `${a}, ${site.city}` })),
  sameAs: site.social.map((s) => s.href),
  founder: about.team.filter((m) => m.role.startsWith("Founder")).map((m) => ({ "@type": "Person", name: m.name })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${archivo.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
