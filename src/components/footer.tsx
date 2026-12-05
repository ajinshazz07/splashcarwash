import Link from "next/link";
import { nav, site } from "@/content/site";
import { bookMessage, mailLink, telLink, waLink } from "@/lib/links";
import { BrandIcon } from "./brand-icon";
import { SectionBubbles, WaveEdge } from "./blocks";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="relative bg-[#080808] text-white">
      <WaveEdge className="text-[#080808]" />
      <SectionBubbles count={14} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1fr_0.8fr_1.35fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-ink-soft">{site.tagline} in {site.city}.</p>
        </div>
        <div>
          <h2 className="heading text-lg">Pages</h2>
          <ul className="mt-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-wash inline-block py-2.5 text-white/80 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="heading text-lg">Talk to us</h2>
          <ul className="mt-3 space-y-1 text-white/80">
            <li><a href={telLink} className="hover-row flex min-h-11 items-center gap-3 py-2 hover:text-white"><BrandIcon name="phone" />{site.phone}</a></li>
            <li><a href={waLink(bookMessage())} target="_blank" rel="noopener" className="hover-row flex min-h-11 items-center gap-3 py-2 hover:text-white"><BrandIcon name="whatsapp" />WhatsApp</a></li>
            <li><a href={mailLink} className="hover-row flex min-h-11 items-center gap-3 py-2 hover:text-white"><BrandIcon name="gmail" /><span className="break-all">{site.email}</span></a></li>
            <li className="pt-1">{site.hours}</li>
          </ul>
        </div>
        <div>
          <h2 className="heading text-lg">We come to</h2>
          <a href={site.mapsUrl} target="_blank" rel="noopener" className="hover-row mt-3 flex items-start gap-3 text-white/80 hover:text-white">
            <BrandIcon name="location" className="mt-0.5" />
            <span>{site.serviceAreas.join(", ")}</span>
          </a>
          <ul className="mt-5 flex gap-3">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener" aria-label={`Splash on ${s.label}`} className="hover-row grid h-12 w-12 place-items-center">
                  <BrandIcon name={s.icon} size={36} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 pt-5 pb-[calc(6rem+env(safe-area-inset-bottom))] text-sm text-white/60 sm:pb-5">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
