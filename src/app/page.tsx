import Link from "next/link";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { HeroPhoto } from "@/components/hero-photo";
import { BookButtons, CtaBand, PackageCard } from "@/components/blocks";
import { heroImage, packages, reviews, site, steps } from "@/content/site";

export default function Home() {
  const featured = packages.filter((p) => p.featured);
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <HeroPhoto photo={heroImage} />
        <HeroBackdrop clear bubbles={9} />
        <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-end px-5 pb-36 pt-24 sm:min-h-[600px] sm:justify-center sm:pb-28 sm:pt-20 lg:min-h-[680px]">
          <h1 className="rise display max-w-[13ch] text-[clamp(2.7rem,11vw,5.25rem)]" style={{ "--i": 1 } as React.CSSProperties}>
            Your car, washed where it&apos;s parked.
          </h1>
          <p className="rise mt-5 max-w-xl text-lg text-ink-soft sm:mt-6 sm:text-xl" style={{ "--i": 2 } as React.CSSProperties}>
            Splash comes to your home or office in {site.city} and washes,
            cleans or fully details your car on the spot. Message us, pick a
            time, carry on with your day.
          </p>
          <div className="rise mt-7 sm:mt-8" style={{ "--i": 3 } as React.CSSProperties}>
            <BookButtons />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="how"
        className="bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 id="how" className="heading text-3xl sm:text-4xl">
            How booking works
          </h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span
                  className={`display grid h-14 w-14 place-items-center rounded-2xl text-2xl text-ink ${["bg-pink", "bg-aqua", "bg-lilac", "bg-peach"][i % 4]}`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="heading mt-4 text-xl">{s.title}</h3>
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
                <li key={r.name + r.text} className="rounded-[1.5rem] bg-white p-6 shadow-[0_10px_30px_rgba(35,31,64,0.06)]">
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
