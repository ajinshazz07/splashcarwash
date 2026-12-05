import type { Metadata } from "next";
import { about, heroImage, packages, site } from "@/content/site";

/**
 * One place for each page's search and sharing tags, so every page gets a
 * title, description, canonical address and a matching link preview (og:url).
 * Titles lead with what people search for; the layout adds "| Splash".
 */
export function pageMeta({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      description,
      ...(title ? { title: `${title} | ${site.shortName}` } : {}),
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", images: [shareImage] },
  };
}

/** The link-preview picture (src/app/opengraph-image.jpg), repeated here because
    a page's own openGraph settings replace the inherited ones. */
const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name}: your car, washed where it's parked. Book on WhatsApp.`,
};

const abs = (path: string) => new URL(path, site.url).toString();
const BUSINESS_ID = abs("/#business");

/** Social links still set to a bare homepage (TODO in site.ts) are left out. */
const realLinks = site.social.map((s) => s.href).filter((h) => new URL(h).pathname.length > 1);

/** Who Splash is, for Google Search and Maps (schema.org JSON-LD). Facts only: no made-up ratings or prices. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoWash",
        "@id": BUSINESS_ID,
        name: site.name,
        alternateName: site.shortName,
        description: `Mobile car wash and detailing at your home or office in ${site.city}.`,
        url: abs("/"),
        telephone: site.phone,
        email: site.email,
        image: [abs(heroImage.src)],
        logo: abs("/icon-512.png"),
        address: {
          "@type": "PostalAddress",
          addressLocality: site.region.locality,
          addressRegion: site.region.state,
          addressCountry: site.region.country,
        },
        areaServed: [
          { "@type": "City", name: site.region.locality, alternateName: site.region.altName },
          ...site.serviceAreas.map((a) => ({ "@type": "Place", name: `${a}, ${site.city}` })),
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: site.openingHours.days,
            opens: site.openingHours.opens,
            closes: site.openingHours.closes,
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Car wash and detailing at your doorstep",
          itemListElement: packages.map((p) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: p.name, description: p.summary, areaServed: site.region.locality },
            ...(p.price != null ? { price: p.price, priceCurrency: "INR" } : {}),
          })),
        },
        ...(realLinks.length ? { sameAs: realLinks } : {}),
        founder: about.team.filter((m) => m.role.startsWith("Founder")).map((m) => ({ "@type": "Person", name: m.name })),
      },
      {
        "@type": "WebSite",
        "@id": abs("/#website"),
        url: abs("/"),
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": BUSINESS_ID },
      },
    ],
  };
}

/** Home › Page trail, matching the visible breadcrumb on inner pages. */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
      { "@type": "ListItem", position: 2, name, item: abs(path) },
    ],
  };
}

/** Safe to put inside <script type="application/ld+json">. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
