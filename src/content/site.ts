/**
 * Everything the client supplies lives here (quotation section 7).
 * Lines marked TODO are placeholders until Splash sends the real details.
 */
export const site = {
  name: "Splash Mobile Car Detailing",
  shortName: "Splash",
  tagline: "Car wash and detailing at your doorstep",
  // TODO: the live domain once bought (used for SEO, sitemap and links).
  url: "https://www.splashcardetailing.in",
  // TODO: real numbers. Digits only for WhatsApp, with country code.
  phone: "+91 90000 00000",
  whatsapp: "919000000000",
  email: "hello@splashcardetailing.in", // TODO
  city: "Your city", // TODO: e.g. "Chennai"
  // TODO: the areas Splash covers.
  serviceAreas: ["Area one", "Area two", "Area three", "Area four", "Area five"],
  hours: "Every day, 8 am to 7 pm", // TODO: confirm
  // TODO: Google Maps search text for the map on the Contact page.
  mapQuery: "Chennai, Tamil Nadu",
  social: [
    { label: "Instagram", href: "https://instagram.com/" }, // TODO
    { label: "Facebook", href: "https://facebook.com/" }, // TODO
  ],
  // TODO: link to the Google Business Profile reviews once it exists.
  googleReviewsUrl: "",
} as const;

export type Package = {
  id: string;
  name: string;
  summary: string;
  includes: string[];
  /** Rupees. Null shows "Ask for price" until Splash confirms prices. */
  price: number | null;
  /** Shown on the Home page. */
  featured?: boolean;
};

// TODO: confirm names, inclusions and prices with Splash.
export const packages: Package[] = [
  {
    id: "exterior",
    name: "Exterior wash",
    summary: "A thorough outside wash for regular upkeep.",
    includes: ["Foam pre-wash and hand wash", "Wheels, tyres and arches", "Glass and mirrors", "Hand dry with microfibre"],
    price: null,
    featured: true,
  },
  {
    id: "interior",
    name: "Interior clean",
    summary: "A fresh cabin: dust, crumbs and fingerprints gone.",
    includes: ["Vacuum seats, floor and boot", "Dashboard, doors and console wiped", "Inside glass", "Floor mats cleaned"],
    price: null,
  },
  {
    id: "full",
    name: "Full wash",
    summary: "Inside and out in one visit. Our most booked service.",
    includes: ["Everything in the exterior wash", "Everything in the interior clean", "Tyre dressing", "Light air freshener"],
    price: null,
    featured: true,
  },
  {
    id: "detailing",
    name: "Deep detailing",
    summary: "For a car that needs real attention, or before a sale.",
    includes: ["Everything in the full wash", "Machine polish and wax", "Seat and carpet shampoo", "Engine bay dust-off"],
    price: null,
    featured: true,
  },
];

export const addOns: { name: string; price: number | null }[] = [
  { name: "Wax coat", price: null },
  { name: "Seat shampoo", price: null },
  { name: "Odour treatment", price: null },
  { name: "Headlight restoration", price: null },
];

export const steps = [
  { title: "Message us", text: "Send your car, area and a time that suits you on WhatsApp." },
  { title: "We confirm", text: "We reply with the price and a slot." },
  { title: "We wash on the spot", text: "Our team arrives at your home or office with everything needed." },
  { title: "You check it", text: "Walk round the car with us before we leave." },
];

/** Real customer reviews only. The section stays hidden while this is empty. */
export const reviews: { name: string; car?: string; text: string }[] = [
  // TODO: add real reviews from customers or the Google Business Profile, e.g.
  // { name: "Customer name", car: "Hyundai Creta", text: "What they said." },
];

// TODO: replace with Splash's own story.
export const about = {
  story: [
    "Splash started with a simple idea: a clean car should not cost you half a Sunday in a queue.",
    "We come to your home or office, wash your car where it is parked, and leave the spot as we found it. You get on with your day.",
  ],
  // TODO: the products and equipment Splash really uses.
  equipment: [
    { name: "pH-neutral car shampoo", why: "Lifts dirt without stripping wax or dulling paint." },
    { name: "Microfibre towels and mitts", why: "Soft on paint, so no swirl marks from rough cloths." },
    { name: "Portable pressure washer", why: "Clears wheel arches and sills properly." },
    { name: "Cordless vacuum", why: "Gets into seat rails, door pockets and the boot." },
  ],
  doorstep: [
    { title: "No driving, no waiting", text: "The car stays where it is. You stay where you are." },
    { title: "Done while you work", text: "Book for office hours and come back to a clean car." },
    { title: "One team, start to finish", text: "The people who wash it are the people you talk to." },
  ],
  // TODO: team members, e.g. { name: "Name", role: "Founder" }
  team: [] as { name: string; role: string }[],
};

/**
 * Before/after photos. Put files in public/assets/images and list them here,
 * e.g. before: "/assets/images/swift-before.jpg".
 * Until then the gallery shows drawn placeholders.
 */
export const gallery: { before?: string; after?: string; caption: string; kind: "exterior" | "interior" }[] = [
  { caption: "Full wash, hatchback", kind: "exterior" },
  { caption: "Deep detailing, sedan", kind: "exterior" },
  { caption: "Interior clean, SUV", kind: "interior" },
  { caption: "Exterior wash, compact SUV", kind: "exterior" },
];

/**
 * Happy customer cars: plain photos (no before/after pair), e.g. the finished
 * car with its owner. Put files in public/assets/images and list them here, like
 * { src: "/assets/images/swift-ravi.jpg", caption: "Maruti Swift, after a full wash" }.
 * The section stays hidden while this list is empty.
 */
export const customerCars: { src: string; caption: string }[] = [];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact and booking" },
];
