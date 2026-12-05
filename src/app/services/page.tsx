import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PackageCard, PageIntro } from "@/components/blocks";
import { addOns, packages, site } from "@/content/site";
import { formatPrice } from "@/lib/links";

export const metadata: Metadata = pageMeta({
  title: `Car Wash Packages and Prices in ${site.city}`,
  description: `Doorstep car wash packages in ${site.city}: exterior wash, interior cleaning, full wash and deep detailing. Prices and what's included.`,
  path: "/services/",
});

export default function Services() {
  return (
    <>
      <PageIntro title="Services and prices" crumb={{ name: "Services", path: "/services/" }}>
        <p>Every package is done at your home or office. Pick one and book it on WhatsApp; we confirm the slot.</p>
      </PageIntro>
      <section aria-label="Packages" className="mx-auto max-w-6xl px-5 pb-14">
        <div className="grid gap-6 md:grid-cols-2">
          {packages.map((p) => (
            <PackageCard key={p.id} p={p} />
          ))}
        </div>
      </section>
      <section aria-labelledby="addons" className="border-t border-white/10 bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 id="addons" className="heading text-3xl">Add to any package</h2>
          <ul className="mt-6 max-w-2xl divide-y divide-ink/10">
            {addOns.map((a) => (
              <li key={a.name} className="flex items-center justify-between gap-4 py-4">
                <span className="text-lg font-semibold">{a.name}</span>
                <span className="text-ink-soft">{formatPrice(a.price)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-ink-soft">
            Prices depend on the size of the car. Tell us the model when you book and we confirm the price before we start.
          </p>
        </div>
      </section>
      <CtaBand title="Not sure which one?" text="Send us a photo of the car on WhatsApp and we'll suggest a package." />
    </>
  );
}
