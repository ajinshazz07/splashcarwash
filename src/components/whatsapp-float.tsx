import { bookMessage, waLink } from "@/lib/links";
import { BrandIcon } from "./brand-icon";

/** Tablets and up; phones get the bottom booking bar instead. */
export function WhatsAppFloat() {
  return (
    <a
      href={waLink(bookMessage())}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Splash on WhatsApp"
      className="float-wa fixed bottom-5 right-5 z-40 hidden h-16 w-16 place-items-center rounded-full drop-shadow-[0_6px_14px_rgba(16,36,49,0.35)] sm:grid"
    >
      <BrandIcon name="whatsapp" size={64} />
    </a>
  );
}
