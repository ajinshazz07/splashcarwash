import type { Metadata } from "next";
import { BeforeAfter } from "@/components/before-after";
import { CtaBand, PageIntro } from "@/components/blocks";
import { customerCars, gallery, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Before and after gallery",
  description: `Before and after photos of car exteriors and interiors washed and detailed by ${site.name} at customers' homes and offices in ${site.city}.`,
  alternates: { canonical: "/gallery/" },
};

const groups = [
  { kind: "exterior", title: "Exterior", text: "Paint, glass, wheels and tyres." },
  { kind: "interior", title: "Interior", text: "Seats, carpets, dashboard and doors." },
] as const;

export default function Gallery() {
  return (
    <>
      <PageIntro title="Before and after">
        <p>Drag across each photo to compare the car before and after our visit.</p>
      </PageIntro>

      {groups.map(({ kind, title, text }) => {
        const items = gallery.filter((g) => g.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind} aria-labelledby={`g-${kind}`} className="mx-auto max-w-6xl px-5 pb-14">
            <h2 id={`g-${kind}`} className="heading text-3xl">{title}</h2>
            <p className="mt-1 text-ink-soft">{text}</p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              {items.map((g) => (
                <BeforeAfter key={g.caption} before={g.before} after={g.after} caption={g.caption} view={kind} />
              ))}
            </div>
          </section>
        );
      })}

      {customerCars.length > 0 && (
        <section aria-labelledby="g-customers" className="border-t border-ink/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 id="g-customers" className="heading text-3xl">Happy customers</h2>
            <p className="mt-1 text-ink-soft">Cars we finished, back with their owners.</p>
            <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              {customerCars.map((c) => (
                <li key={c.src}>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.src} alt={c.caption} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                    <figcaption className="mt-2 text-sm text-ink-soft">{c.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Want yours to look like this?" text="Book a wash and we'll bring the shine to you." />
    </>
  );
}
