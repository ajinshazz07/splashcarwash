import Link from "next/link";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { HeroPhoto } from "@/components/hero-photo";
import { BookButtons, CtaBand, PackageCard } from "@/components/blocks";
import { heroImage, packages, reviews, site, steps } from "@/content/site";

export default function Home() {
  const featured = packages.filter((p) => p.featured);
  return (
    <>
      <section className="relative isolate overflow-hidden text-white">
        <HeroPhoto photo={heroImage} />
        <HeroBackdrop clear bubbles={9} />
        <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-end px-5 pb-36 pt-24 sm:min-h-[600px] sm:justify-center sm:pb-28 sm:pt-20 lg:min-h-[680px]">
          <h1 className="display max-w-[14ch] text-[clamp(2.4rem,10vw,4.75rem)] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            Your car, washed where it&apos;s parked.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/90 sm:mt-6 sm:text-xl">
            Splash comes to your home or office in {site.city} and washes,
            cleans or fully details your car on the spot. Message us, pick a
            time, carry on with your day.
          </p>
          <div className="mt-7 sm:mt-8">
            <BookButtons dark />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="how"
        className="border-b border-ink/10 bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 id="how" className="heading text-3xl sm:text-4xl">
            How booking works
          </h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span
                  className="display text-5xl text-splash"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="heading mt-2 text-xl">{s.title}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="packages"
        className="mx-auto max-w-6xl px-5 py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="packages" className="heading text-3xl sm:text-4xl">
            Popular packages
          </h2>
          <Link
            href="/services/"
            className="inline-block py-2.5 font-bold text-splash-deep underline decoration-2 underline-offset-4"
          >
            See all services and prices
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <PackageCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {reviews.length > 0 && (
        <section aria-labelledby="reviews" className="bg-foam/50">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 id="reviews" className="heading text-3xl sm:text-4xl">
              What customers say
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.name + r.text} className="rounded-2xl bg-white p-6">
                  <blockquote className="text-lg">“{r.text}”</blockquote>
                  <p className="mt-4 font-bold">
                    {r.name}
                    {r.car && (
                      <span className="font-normal text-ink-soft">
                        , {r.car}
                      </span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
            {site.googleReviewsUrl && (
              <a
                href={site.googleReviewsUrl}
                target="_blank"
                rel="noopener"
                className="mt-6 inline-block font-bold text-splash-deep underline underline-offset-4"
              >
                Read all our Google reviews
              </a>
            )}
          </div>
        </section>
      )}

      <CtaBand
        title="Dirty car? We'll come to it."
        text={`We cover ${site.serviceAreas.slice(0, 3).join(", ")} and nearby. Tell us where you are.`}
      />
    </>
  );
}
