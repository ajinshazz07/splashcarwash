import { site } from "@/content/site";

export const waLink = (message: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
export const telLink = `tel:${site.phone.replace(/\s+/g, "")}`;
export const mailLink = `mailto:${site.email}`;

export const bookMessage = (packageName?: string) =>
  packageName
    ? `Hi Splash, I'd like to book the ${packageName}. My car is: \nMy area is: `
    : `Hi Splash, I'd like to book a car wash. My car is: \nMy area is: `;

export const formatPrice = (p: number | null) =>
  p == null ? "Ask for price" : `₹${p.toLocaleString("en-IN")}`;
