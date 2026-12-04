import { bookMessage, telLink, waLink } from "@/lib/links";
import { BrandIcon } from "./brand-icon";

/** Phones only: Call and WhatsApp always within thumb reach. */
export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(16,36,49,0.12)] backdrop-blur sm:hidden">
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <a href={telLink} className="btn btn-line min-h-12 whitespace-nowrap px-4 text-ink">
          <BrandIcon name="phone" size={24} />
          Call
        </a>
        <a href={waLink(bookMessage())} target="_blank" rel="noopener" className="btn btn-wax min-h-12 whitespace-nowrap px-3">
          <BrandIcon name="whatsapp" size={24} />
          <span className="min-[400px]:hidden">WhatsApp</span>
          <span className="hidden min-[400px]:inline">Book on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
