import type { Metadata } from "next";
import { BeforeAfter } from "@/components/before-after";
import { CtaBand, PageIntro } from "@/components/blocks";
import { gallery, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Before and after gallery",
  description: `Before and after photos of cars washed and detailed by ${site.name} at customers' homes and offices in ${site.city}.`,
  alternates: { canonical: "/gallery/" },
};

export default function Gallery() {
  return (
    <>
      <PageIntro title="Before and after">
        <p>Drag across each photo to compare the car before and after our visit.</p>
      </PageIntro>
      <section aria-label="Before and after photos" className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-8 md:grid-cols-2">
          {gallery.map((g) => (
            <BeforeAfter key={g.caption} before={g.before} after={g.after} caption={g.caption} />
          ))}
        </div>
      </section>
      <CtaBand title="Want yours to look like this?" text="Book a wash and we'll bring the shine to you." />
    </>
  );
}
