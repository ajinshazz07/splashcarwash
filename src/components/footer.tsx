import Link from "next/link";
import { nav, site } from "@/content/site";
import { mailLink, telLink } from "@/lib/links";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-foam/90">{site.tagline} in {site.city}.</p>
        </div>
        <div>
          <h2 className="heading text-lg">Pages</h2>
          <ul className="mt-3 space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-white/80 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="heading text-lg">Talk to us</h2>
          <ul className="mt-3 space-y-2 text-white/80">
            <li><a href={telLink} className="hover:text-white">{site.phone}</a></li>
            <li><a href={mailLink} className="break-all hover:text-white">{site.email}</a></li>
            <li>{site.hours}</li>
          </ul>
        </div>
        <div>
          <h2 className="heading text-lg">We come to</h2>
          <p className="mt-3 text-white/80">{site.serviceAreas.join(", ")}</p>
          <ul className="mt-4 flex gap-4">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener" className="font-semibold text-foam hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-white/60">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
