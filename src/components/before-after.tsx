"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CarArt, type ArtView } from "./car-art";

type Props = {
  before?: string;
  after?: string;
  caption: string;
  /** Which drawing to show until real photos are added. */
  view?: ArtView;
  /** One squeegee-like sweep on first view (the hero only). */
  sweep?: boolean;
  className?: string;
};

export function BeforeAfter({ before, after, caption, view = "exterior", sweep = false, className = "" }: Props) {
  const [pos, setPos] = useState(sweep ? 88 : 50);
  const touched = useRef(false);

  useEffect(() => {
    let frame = 0;
    if (!sweep || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => setPos(50));
      return () => cancelAnimationFrame(frame);
    }
    const start = performance.now() + 500;
    const tick = (t: number) => {
      if (touched.current) return;
      const p = Math.min(1, Math.max(0, (t - start) / 1300));
      const ease = 1 - Math.pow(1 - p, 3);
      setPos(88 - ease * 38);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [sweep]);

  const layer = (src: string | undefined, dirty: boolean) =>
    src ? (
      <Image src={src} alt={`${caption}, ${dirty ? "before" : "after"}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
    ) : (
      <CarArt dirty={dirty} view={view} label={`${caption}, ${dirty ? "before" : "after"} (illustration)`} />
    );

  return (
    <figure className={className}>
      <div className="relative aspect-[2/1] select-none overflow-hidden rounded-2xl bg-ink/5">
        <div className="absolute inset-0">{layer(after, false)}</div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {layer(before, true)}
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-volt" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-volt text-rinse shadow-[0_4px_14px_rgba(16,36,49,0.35)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-sm font-semibold text-white">Before</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-volt px-3 py-1 text-sm font-semibold text-rinse">After</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => {
            touched.current = true;
            setPos(Number(e.target.value));
          }}
          onPointerDown={() => (touched.current = true)}
          aria-label={`Compare before and after: ${caption}`}
          aria-valuetext={`${Math.round(pos)}% before shown`}
          className="compare-range absolute inset-0 h-full w-full focus-visible:outline-offset-[-3px]"
        />
      </div>
      <figcaption className="mt-2 text-sm text-ink-soft">{caption}</figcaption>
    </figure>
  );
}
