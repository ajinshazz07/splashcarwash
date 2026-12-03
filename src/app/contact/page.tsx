import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks";
import { BookingForm } from "@/components/booking-form";
import { site } from "@/content/site";
import { bookMessage, mailLink, telLink, waLink } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact and booking",
  description: `Book a mobile car wash in ${site.city}. Call, WhatsApp or send a booking enquiry to ${site.name}. Areas we cover and how to reach us.`,
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return (
    <>
      <PageIntro title="Book a wash">
        <p>Fill in the form, or reach us directly. We reply on WhatsApp during working hours.</p>
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 lg:grid-cols-[1.4fr_1fr]">
        <BookingForm />
        <div className="space-y-8">
          <div>
            <h2 className="heading text-2xl">Reach us</h2>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-sm font-semibold text-ink-soft">Phone</dt>
                <dd><a href={telLink} className="text-lg font-bold text-splash-deep">{site.phone}</a></dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-soft">WhatsApp</dt>
                <dd><a href={waLink(bookMessage())} target="_blank" rel="noopener" className="text-lg font-bold text-splash-deep">Chat with us</a></dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-soft">Email</dt>
                <dd><a href={mailLink} className="break-all text-lg font-bold text-splash-deep">{site.email}</a></dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-soft">Hours</dt>
                <dd className="text-lg">{site.hours}</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="heading text-2xl">Areas we cover</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.serviceAreas.map((a) => (
                <li key={a} className="rounded-full bg-foam px-4 py-1.5 font-semibold">{a}</li>
              ))}
            </ul>
            <p className="mt-3 text-ink-soft">Outside these? Ask us, we may still come.</p>
          </div>
          <div>
            <h2 className="heading text-2xl">Follow our work</h2>
            <ul className="mt-3 flex gap-5">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" className="font-bold text-splash-deep underline underline-offset-4">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section aria-label="Map of our service area">
        <iframe
          title={`Map of ${site.city}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
          className="block h-[360px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
