import { bookMessage, waLink } from "@/lib/links";
import { WhatsApp } from "./icons";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(bookMessage())}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Splash on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_6px_20px_rgba(16,36,49,0.35)] hover:scale-105"
    >
      <WhatsApp className="h-8 w-8" />
    </a>
  );
}
