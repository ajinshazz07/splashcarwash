import Image from "next/image";
import type { Package } from "@/content/site";
import { bookMessage, formatPrice, telLink, waLink } from "@/lib/links";
import { BUBBLES, HeroBackdrop, WAVE } from "./hero-backdrop";
import { Check, Phone, WhatsApp } from "./icons";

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
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate mb-10">
      <HeroBackdrop edge="var(--color-rinse)" bubbles={6} />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-12 sm:pt-16">
        <h1 className="display max-w-3xl text-4xl sm:text-6xl">{title}</h1>
        {children && (
          <div className="mt-5 max-w-2xl text-lg text-ink-soft">{children}</div>
        )}
      </div>
    </section>
  );
}

export function BookButtons({
  dark = false,
  packageName,
}: {
  dark?: boolean;
  packageName?: string;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={waLink(bookMessage(packageName))}
        target="_blank"
        rel="noopener"
        className="btn btn-wax"
      >
        <WhatsApp className="h-5 w-5" />
        Book on WhatsApp
      </a>
      <a
        href={telLink}
        className={`btn btn-line ${dark ? "text-white" : "text-ink"}`}
      >
        <Phone className="h-5 w-5" />
        Call us
      </a>
    </div>
  );
}

export function PackageCard({ p }: { p: Package }) {
  return (
    <article className="card-lift flex flex-col overflow-hidden rounded-2xl border-2 border-ink/10 bg-white">
      {p.image && (
        <div className="wipe-in photo-zoom relative aspect-[16/9] bg-ink/10">
          <Image
            src={p.image}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="heading text-2xl">{p.name}</h3>
        <p className="mt-2 text-ink-soft">{p.summary}</p>
        <ul className="mt-5 space-y-2">
          {p.includes.map((i) => (
            <li key={i} className="flex gap-2">
              <Check className="mt-1 h-5 w-5 shrink-0 text-splash" />
              <span>{i}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-6">
          <p
            className={`heading ${p.price == null ? "text-lg text-ink-soft" : "text-2xl"}`}
          >
            {formatPrice(p.price)}
          </p>
          <a
            href={waLink(bookMessage(p.name))}
            target="_blank"
            rel="noopener"
            className="btn btn-wax min-h-11 whitespace-nowrap px-5 py-2"
            aria-label={`Book ${p.name} on WhatsApp`}
          >
            Book now
          </a>
        </div>
      </div>
    </article>
  );
}

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative bg-splash text-white">
      <WaveEdge className="text-splash" />
      <SectionBubbles count={8} />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="display text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-3 text-lg text-white/90">{text}</p>
        </div>
        <BookButtons dark />
      </div>
    </section>
  );
}
