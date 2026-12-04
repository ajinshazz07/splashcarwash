import Image from "next/image";

/** Icons in public/assets/icons (transparent PNGs, 256 px). */
export type BrandIconName = "whatsapp" | "phone" | "gmail" | "location" | "google-maps" | "instagram" | "facebook";

/** Decorative: the link or text next to it says what it is. */
export function BrandIcon({ name, size = 28, className = "" }: { name: BrandIconName; size?: number; className?: string }) {
  return (
    <Image
      src={`/assets/icons/${name}.png`}
      alt=""
      width={size}
      height={size}
      className={`icon-pop shrink-0 ${className}`}
    />
  );
}
