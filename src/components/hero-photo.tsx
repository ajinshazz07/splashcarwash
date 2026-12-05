import Image from "next/image";
import type { Photo } from "@/content/site";

/**
 * Full-bleed hero background: revealed by one squeegee wipe on load, then a
 * slow zoom and drift, under a dark shade so white text stays readable.
 * CSS only; still when the visitor prefers reduced motion.
 */
export function HeroPhoto({ photo }: { photo: Photo }) {
  return (
    <div aria-hidden="true" className="hero-photo absolute inset-0 -z-10 overflow-hidden bg-ink">
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="100vw"
        preload
        className="hero-photo-img object-cover object-[70%_50%]"
      />
      <span className="hero-tint absolute inset-0" />
      <span className="hero-shade absolute inset-0" />
      <span className="hero-photo-blade" />
    </div>
  );
}
