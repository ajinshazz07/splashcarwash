import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { HeroPhoto } from "@/components/hero-photo";
import { BookButtons, CtaBand, PackageCard } from "@/components/blocks";
import { about, heroImage, packages, reviews, site, steps } from "@/content/site";
import { bookMessage, waLink } from "@/lib/links";
import { WhatsApp } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  description: `Mobile car wash and detailing at your home or office in ${site.city}. Exterior wash, interior cleaning and deep detailing. Book on WhatsApp in a minute.`,
  path: "/",
});

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Home() {
  const featured = packages.filter((p) => p.featured);
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <HeroPhoto photo={heroImage} />
        <div aria-hidden="true" className="blue-glow pointer-events-none absolute -bottom-40 right-[-10%] -z-0 h-[32rem] w-[48rem]" />
        <HeroBackdrop clear bubbles={7} />
        <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-end px-5 pb-40 pt-24 sm:min-h-[620px] sm:justify-center sm:pb-60 sm:pt-20 lg:min-h-[720px]">
          <h1 className="rise display max-w-[14ch] text-[clamp(2.6rem,9.5vw,4.75rem)] text-white" style={rise(1)}>
            Your car, washed <span className="text-volt">where it&apos;s parked.</span>
          </h1>
          <p className="rise mt-5 max-w-xl text-lg text-ink-soft sm:mt-6 sm:text-xl" style={rise(2)}>
            Splash comes to your home or office in {site.city} and washes,
            cleans or fully details your car on the spot. Message us, pick a
            time, carry on with your day.
          </p>
          <div className="rise mt-7 sm:mt-8" style={rise(3)}>
            <BookButtons />
          </div>
        </div>
      </section>

      {/* Frosted cards that sit across the bottom edge of the hero photo. */}
      <div className="relative z-10 mx-auto -mt-28 max-w-6xl px-5 sm:-mt-52">
        <ul
          className="rise -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-0 sm:overflow-hidden sm:rounded-2xl sm:p-0 lg:ml-auto lg:max-w-[48rem]"
          style={rise(4)}
          aria-label="Why people book us"
        >
          {about.doorstep.map((d, i) => (
            <li
              key={d.title}
              className={`glass w-[78%] shrink-0 snap-start rounded-2xl p-5 sm:w-auto sm:rounded-none ${i === 1 ? "sm:bg-white/10" : ""}`}
              style={{ borderTop: "2px solid var(--color-wave)" }}
            >
              <h2 className="heading text-lg text-white">{d.title}</h2>
              <p className="mt-1.5 text-sm text-ink-soft">{d.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <section aria-labelledby="about" className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:pb-20 sm:pt-28">
        <div className="grid gap-6 lg:grid-cols-[12rem_1fr]">
          <p className="eyebrow pt-3">About Splash</p>
          <div>
            <h2 id="about" className="heading max-w-[24ch] text-[clamp(1.75rem,4vw,2.6rem)] text-white">
              A clean car should not cost you half a Sunday in a queue.{" "}
              <span className="text-volt">We wash it where it&apos;s parked, at home or at work.</span>
            </h2>
            <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:mt-10 sm:gap-6 sm:pt-8 md:grid-cols-[1fr_1.6fr]">
              <Link href="/about/" className="link-wash order-2 self-start py-2.5 font-semibold text-white md:order-none">
                More about us
              </Link>
              <p className="text-ink-soft">{about.story[1]}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="packages" className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Our services</p>
          <h2 id="packages" className="heading mt-3 text-3xl text-white sm:text-[2.6rem]">
            Washes and detailing, done at your door
          </h2>
          <p className="mt-4 text-ink-soft">
            Pick a package and book it on WhatsApp. We confirm the price for
            your car before we start.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:mt-12 md:grid-cols-3">
          {featured.map((p) => (
            <PackageCard key={p.id} p={p} />
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link href="/services/" className="link-wash inline-block py-2.5 font-semibold text-volt">
            See all services and add-ons
          </Link>
        </p>
      </section>

      <section aria-labelledby="how" className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 id="how" className="heading mt-3 max-w-[18ch] text-3xl text-white sm:text-[2.4rem]">
              Booked in one message, washed on your driveway.
            </h2>
            <a href={waLink(bookMessage())} target="_blank" rel="noopener" className="btn btn-wax mt-6 min-h-11 px-5 py-2 text-sm">
              <WhatsApp className="h-4 w-4" />
              Message us now
            </a>
            <ol className="mt-8 sm:mt-10">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-2 border-b border-white/10 py-5 first:pt-0">
                  <span className="heading text-wave">{String(i + 1).padStart(2, "0")}.</span>
                  <div>
                    <h3 className="heading text-lg text-white">{s.title}</h3>
                    <p className="mt-1 text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="wipe-in relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-panel shadow-[0_0_0_1px_rgb(59_156_255/0.35),0_30px_80px_-20px_rgb(59_156_255/0.35)]">
            <Image
              src="/assets/images/image7.jpeg"
              alt="Rinsing a muddy SUV on the driveway"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="glass absolute inset-x-4 bottom-4 rounded-2xl p-5 sm:inset-x-6 sm:bottom-6">
              <p className="heading text-lg text-white">{site.hours}</p>
              <p className="mt-1 text-sm text-ink-soft">At homes and offices across {site.city}.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="why" className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
        <div className="panel relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="blue-glow pointer-events-none absolute -right-32 -top-40 h-96 w-96" />
          <div className="grid gap-6 lg:grid-cols-[12rem_1fr]">
            <p className="eyebrow pt-3">Why Splash</p>
            <div>
              <h2 id="why" className="heading max-w-[22ch] text-3xl text-white sm:text-[2.4rem]">
                The right kit, <span className="text-volt">brought to your car.</span>
              </h2>
              <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {about.equipment.map((e) => (
                  <div key={e.name} className="relative border-t border-white/10 pt-5 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-12 before:bg-wave">
                    <dt className="heading text-lg text-white">{e.name}</dt>
                    <dd className="mt-1.5 text-ink-soft">{e.why}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section aria-labelledby="reviews" className="mx-auto max-w-6xl px-5 py-16">
          <p className="eyebrow text-center">Customer reviews</p>
          <h2 id="reviews" className="heading mt-3 text-center text-3xl text-white sm:text-4xl">
            What customers say
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.name + r.text} className="panel rounded-2xl p-6">
                <blockquote className="text-white/90">“{r.text}”</blockquote>
                <p className="mt-4 font-semibold text-white">
                  {r.name}
                  {r.car && <span className="font-normal text-ink-soft">, {r.car}</span>}
                </p>
              </li>
            ))}
          </ul>
          {site.googleReviewsUrl && (
            <p className="mt-6 text-center">
              <a href={site.googleReviewsUrl} target="_blank" rel="noopener" className="link-wash font-semibold text-volt">
                Read all our Google reviews
              </a>
            </p>
          )}
        </section>
      )}

      <CtaBand
        title="Dirty car? We'll come to it."
        text={`We cover ${site.serviceAreas.slice(0, 3).join(", ")} and nearby. Tell us where you are.`}
      />
    </>
  );
}
