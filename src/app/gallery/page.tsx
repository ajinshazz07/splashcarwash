import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { BeforeAfter } from "@/components/before-after";
import { CtaBand, PageIntro } from "@/components/blocks";
import { customerCars, gallery, photos, site, type PhotoKind } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: `Car Wash and Detailing Photos, ${site.city}`,
  description: `Photos of car exterior washes, interior cleaning and bike washes by ${site.name}, done at customers' homes and offices in ${site.city}.`,
  path: "/gallery/",
});

const groups: { kind: PhotoKind; title: string; text: string }[] = [
  { kind: "exterior", title: "Exterior", text: "Foam, rinse, wheels and glass." },
  { kind: "interior", title: "Interior", text: "Seats, carpets, dashboard and vents." },
  { kind: "bike", title: "Bikes", text: "Motorcycles and scooters, washed the same careful way." },
];

export default function Gallery() {
  const pairs = gallery.filter((g) => g.before && g.after);
  return (
    <>
      <PageIntro title="Gallery" crumb={{ name: "Gallery", path: "/gallery/" }}>
        <p>Exterior washes, interior cleaning and bike care.</p>
      </PageIntro>

      {pairs.length > 0 && (
        <section aria-labelledby="g-pairs" className="mx-auto max-w-6xl px-5 pb-14">
          <h2 id="g-pairs" className="heading text-3xl">Before and after</h2>
          <p className="mt-1 text-ink-soft">Drag across each photo to compare.</p>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {pairs.map((g) => (
              <BeforeAfter key={g.caption} before={g.before} after={g.after} caption={g.caption} view={g.kind} />
            ))}
          </div>
        </section>
      )}

      {groups.map(({ kind, title, text }) => {
        const items = photos.filter((p) => p.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind} aria-labelledby={`g-${kind}`} className="mx-auto max-w-6xl px-5 pb-14">
            <h2 id={`g-${kind}`} className="heading text-3xl">{title}</h2>
            <p className="mt-1 text-ink-soft">{text}</p>
            <ul className="mt-6 columns-2 gap-4 lg:columns-3">
              {items.map((p) => (
                <li key={p.src} className="mb-4 break-inside-avoid">
                  <figure>
                    <div className="wipe-in photo-zoom rounded-[1.5rem] bg-panel">
                      <Image
                        src={p.src}
                        alt={p.caption}
                        width={p.width}
                        height={p.height}
                        sizes="(min-width: 1024px) 360px, 50vw"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-2 text-sm text-ink-soft">{p.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {customerCars.length > 0 && (
        <section aria-labelledby="g-customers" className="border-t border-white/10 bg-panel">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 id="g-customers" className="heading text-3xl">Happy customers</h2>
            <p className="mt-1 text-ink-soft">Cars we finished, back with their owners.</p>
            <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              {customerCars.map((c) => (
                <li key={c.src}>
                  <figure>
                    <div className="photo-zoom relative aspect-[4/3] rounded-[1.5rem] bg-panel">
                      <Image src={c.src} alt={c.caption} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
                    </div>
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
