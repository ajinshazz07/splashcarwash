import { getImageProps } from "next/image";
import type { Photo } from "@/content/site";

type HeroImage = Photo & { mobile: { src: string; width: number; height: number } };

/**
 * Full-bleed hero background: a portrait crop on phones, the wide photo on
 * larger screens. Revealed by one wipe on load, then a slow drift, under a
 * dark shade so white text stays readable. Still under reduced motion.
 */
export function HeroPhoto({ photo }: { photo: HeroImage }) {
  const common = { alt: "", sizes: "100vw" };
  const wide = getImageProps({ ...common, src: photo.src, width: photo.width, height: photo.height }).props;
  const { srcSet: tallSet, ...tall } = getImageProps({
    ...common,
    src: photo.mobile.src,
    width: photo.mobile.width,
    height: photo.mobile.height,
    loading: "eager",
    fetchPriority: "high",
  }).props;

  return (
    <div aria-hidden="true" className="hero-photo absolute inset-0 -z-10 overflow-hidden bg-rinse">
      <picture>
        <source media="(min-width: 640px)" srcSet={wide.srcSet ?? wide.src} />
        <source srcSet={tallSet ?? tall.src} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt="" comes in through the props */}
        <img {...tall} className="hero-photo-img absolute inset-0 h-full w-full object-cover object-[62%_45%]" />
      </picture>
      <span className="hero-tint absolute inset-0" />
      <span className="hero-shade absolute inset-0" />
      <span className="hero-photo-blade" />
    </div>
  );
}
