import Image from "next/image";
import Link from "next/link";
import { breadcrumbJsonLd, jsonLd } from "@/lib/seo";
import type { Package } from "@/content/site";
import { bookMessage, formatPrice, telLink, waLink } from "@/lib/links";
import { BUBBLES, HeroBackdrop, WAVE } from "./hero-backdrop";
import { Arrow, Check, Phone, WhatsApp } from "./icons";

/** A moving water line along the top of a section, in that section's colour. */
export function WaveEdge({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 -top-[71px] h-[72px] overflow-hidden ${className}`}>
      {(["edge-wave edge-wave-back", "edge-wave edge-wave-front"] as const).map((c) => (
        <svg key={c} className={c} viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d={WAVE} fill="currentColor" />
          <path d={WAVE} fill="currentColor" transform="translate(1200 0)" />
        </svg>
      ))}
    </div>
  );
}

/** Foam bubbles rising through a dark section. */
export function SectionBubbles({ count = 12 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {BUBBLES.slice(0, count).map(([left, size, dur, delay], i) => (
        <span
          key={i}
          className="bubble bubble-dark"
          style={{ left: `${left}%`, width: size, height: size, animationDuration: `${dur * 0.8}s`, animationDelay: `-${delay}s` }}
        />
      ))}
    </div>
  );
}

export function PageIntro({
  title,
  crumb,
  children,
}: {
  title: string;
  /** This page in the Home › Page trail (shown, and told to Google). */
  crumb?: { name: string; path: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate mb-10 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_80%_at_85%_0%,rgb(59_156_255/0.18),transparent_70%),radial-gradient(40%_60%_at_10%_100%,rgb(247_233_43/0.06),transparent_70%)]" />
      <HeroBackdrop clear edge="var(--color-rinse)" bubbles={6} />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-10 sm:pt-16">
        {crumb && (
          <>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm">
              <ol className="flex flex-wrap items-center gap-2 text-ink-soft">
                <li>
                  <Link href="/" className="link-wash inline-block py-2 hover:text-white">Home</Link>
                </li>
                <li aria-hidden="true" className="text-wave">/</li>
                <li aria-current="page" className="text-white">{crumb.name}</li>
              </ol>
            </nav>
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd(crumb.name, crumb.path))} />
          </>
        )}
        <h1 className="display max-w-3xl text-4xl text-white sm:text-6xl">{title}</h1>
        {children && (
          <div className="mt-5 max-w-2xl text-lg text-ink-soft">{children}</div>
        )}
      </div>
    </section>
  );
}

export function BookButtons({ packageName }: { packageName?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={waLink(bookMessage(packageName))}
        target="_blank"
        rel="noopener"
        className="btn btn-wax btn-glow"
      >
        <WhatsApp className="h-5 w-5" />
        Book on WhatsApp
      </a>
      <a href={telLink} className="btn btn-line">
        <Phone className="h-5 w-5" />
        Call us
      </a>
    </div>
  );
}

/** Pricing-style card: photo, what is included, price and a full-width book button. */
export function PackageCard({ p }: { p: Package }) {
  return (
    <article className="card-lift panel flex flex-col overflow-hidden rounded-[1.5rem]">
      {p.image && (
        <div className="wipe-in photo-zoom relative m-2 mb-0 aspect-[16/9] overflow-hidden rounded-[1.1rem] bg-panel-2">
          <Image
            src={p.image}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
          <span className="arrow-dot absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-volt text-rinse" aria-hidden="true">
            <Arrow className="h-5 w-5" />
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="heading text-xl text-white">{p.name}</h3>
        <p className="mt-1.5 text-sm text-ink-soft">{p.summary}</p>
        <p className={`heading mt-5 ${p.price == null ? "text-lg text-white" : "text-3xl text-white"}`}>
          {formatPrice(p.price)}
        </p>
        <a
          href={waLink(bookMessage(p.name))}
          target="_blank"
          rel="noopener"
          className="btn btn-wax mt-4 min-h-11 w-full py-2 text-sm"
          aria-label={`Book ${p.name} on WhatsApp`}
        >
          Book this package
        </a>
        <p className="mt-6 text-sm font-semibold text-wave">Included:</p>
        <ul className="mt-3 space-y-2.5 text-sm text-white/80">
          {p.includes.map((i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-[5px] bg-volt">
                <Check className="h-3 w-3 text-rinse" />
              </span>
              <span>{i}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** The one yellow block on each page: where people book. */
export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative mt-20 bg-volt text-rinse">
      <WaveEdge className="text-volt" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="display text-3xl sm:text-[2.6rem]">{title}</h2>
          <p className="mt-3 text-lg text-rinse/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={waLink(bookMessage())} target="_blank" rel="noopener" className="btn btn-glow bg-rinse text-white hover:bg-black">
            <WhatsApp className="h-5 w-5" />
            Book on WhatsApp
          </a>
          <a href={telLink} className="btn border-[1.5px] border-rinse/70 text-rinse hover:bg-rinse/10">
            <Phone className="h-5 w-5" />
            Call us
          </a>
        </div>
      </div>
    </section>
  );
}
