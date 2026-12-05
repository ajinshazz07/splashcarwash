import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageIntro } from "@/components/blocks";
import { BookingForm } from "@/components/booking-form";
import { BrandIcon, type BrandIconName } from "@/components/brand-icon";
import { MapEmbed } from "@/components/map-embed";
import { site } from "@/content/site";
import { bookMessage, mailLink, telLink, waLink } from "@/lib/links";

export const metadata: Metadata = pageMeta({
  title: `Book a Doorstep Car Wash in ${site.city}`,
  description: `Book a mobile car wash in ${site.city}. Call, WhatsApp or send a booking enquiry to ${site.name}. Areas we cover and how to reach us.`,
  path: "/contact/",
});

export default function Contact() {
  return (
    <>
      <PageIntro title="Book a wash" crumb={{ name: "Contact and booking", path: "/contact/" }}>
        <p>Fill in the form, or reach us directly. We reply on WhatsApp during working hours.</p>
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 lg:grid-cols-[1.4fr_1fr]">
        <BookingForm />
        <div className="space-y-8">
          <div>
            <h2 className="heading text-2xl">Reach us</h2>
            <ul className="mt-4 space-y-2">
              {([
                ["phone", "Phone", site.phone, telLink, false],
                ["whatsapp", "WhatsApp", "Chat with us", waLink(bookMessage()), true],
                ["gmail", "Email", site.email, mailLink, false],
              ] as [BrandIconName, string, string, string, boolean][]).map(([icon, label, text, href, external]) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener" } : {})}
                    className="hover-row -mx-2 flex items-center gap-4 rounded-xl px-2 py-2"
                  >
                    <BrandIcon name={icon} size={40} />
                    <span>
                      <span className="block text-sm font-semibold text-ink-soft">{label}</span>
                      <span className="block break-all text-lg font-bold text-wave">{text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4"><span className="block text-sm font-semibold text-ink-soft">Hours</span><span className="text-lg">{site.hours}</span></p>
          </div>
          <div>
            <h2 className="heading text-2xl">Areas we cover</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.serviceAreas.map((a) => (
                <li key={a} className="panel rounded-full px-4 py-1.5 font-semibold">{a}</li>
              ))}
            </ul>
            <p className="mt-3 text-ink-soft">Outside these? Ask us, we may still come.</p>
          </div>
          <div>
            <h2 className="heading text-2xl">Follow our work</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" className="hover-row flex min-h-12 items-center gap-3 panel rounded-full py-1.5 pl-2 pr-5 font-bold">
                    <BrandIcon name={s.icon} size={34} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <MapEmbed query={site.mapQuery} city={site.city} mapsUrl={site.mapsUrl} />
    </>
  );
}
