import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

export const dynamic = "force-static";

// The static site is rebuilt whenever it changes, so the build date is the
// last-changed date Google sees.
const built = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((n) => ({
    url: new URL(n.href, site.url).toString(),
    lastModified: built,
    changeFrequency: "monthly",
    priority: n.href === "/" ? 1 : n.href.startsWith("/contact") || n.href.startsWith("/services") ? 0.9 : 0.7,
  }));
}
