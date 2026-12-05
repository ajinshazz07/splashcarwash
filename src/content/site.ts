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
  // TODO: demo numbers. Replace with Splash's real numbers before launch.
  phone: "+91 90000 00000",
  whatsapp: "919000000000",
  email: "hello@splashcardetailing.in", // TODO
  city: "Calicut",
  // TODO: the areas Splash covers.
  serviceAreas: ["Area one", "Area two", "Area three", "Area four", "Area five"],
  hours: "Every day, 8 am to 7 pm", // TODO: confirm
  // Same hours for Google (24-hour clock). TODO: keep in step with `hours`.
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "19:00" },
  // Google sees "Calicut" as Kozhikode; both names help people find the site.
  region: { locality: "Kozhikode", altName: "Calicut", state: "Kerala", country: "IN" },
  // TODO: paste the code from Google Search Console (HTML tag method), e.g. "AbC123...".
  googleSiteVerification: "",
  // TODO: Google Maps search text for the map on the Contact page.
  mapQuery: "Kozhikode, Kerala",
  // TODO: Splash's Google Maps listing link once the Business Profile exists.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kozhikode%2C%20Kerala",
  social: [
    { label: "Instagram", href: "https://instagram.com/", icon: "instagram" }, // TODO
    { label: "Facebook", href: "https://facebook.com/", icon: "facebook" }, // TODO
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
  /** Photo on the package card (public/assets/images). */
  image?: string;
};

// TODO: confirm names, inclusions and prices with Splash.
export const packages: Package[] = [
  {
    id: "exterior",
    image: "/assets/images/image15.jpeg",
    name: "Exterior wash",
    summary: "A thorough outside wash for regular upkeep.",
    includes: ["Foam pre-wash and hand wash", "Wheels, tyres and arches", "Glass and mirrors", "Hand dry with microfibre"],
    price: null,
    featured: true,
  },
  {
    id: "interior",
    image: "/assets/images/image13.jpeg",
    name: "Interior clean",
    summary: "A fresh cabin: dust, crumbs and fingerprints gone.",
    includes: ["Vacuum seats, floor and boot", "Dashboard, doors and console wiped", "Inside glass", "Floor mats cleaned"],
    price: null,
  },
  {
    id: "full",
    image: "/assets/images/image11.jpeg",
    name: "Full wash",
    summary: "Inside and out in one visit. Our most booked service.",
    includes: ["Everything in the exterior wash", "Everything in the interior clean", "Tyre dressing", "Light air freshener"],
    price: null,
    featured: true,
  },
  {
    id: "detailing",
    image: "/assets/images/image8.jpeg",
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
  team: [{ name: "GOUUTHAMIIVV", role: "Founder, from Calicut" }] as { name: string; role: string }[],
};

/**
 * Before/after photo pairs of the SAME car, shown as drag-to-compare sliders.
 * Put files in public/assets/images and list them here, e.g.
 * { before: "/assets/images/swift-before.jpg", after: "/assets/images/swift-after.jpg",
 *   caption: "Full wash, Maruti Swift", kind: "exterior" }.
 * The section stays hidden until a pair with both photos is listed.
 */
export const gallery: { before?: string; after?: string; caption: string; kind: "exterior" | "interior" }[] = [];

export type PhotoKind = "exterior" | "interior" | "bike";
export type Photo = { src: string; caption: string; kind: PhotoKind; width: number; height: number };

/*
 * TODO BEFORE LAUNCH: image1-image17 are SAMPLE photos collected from other
 * websites and stock libraries. They belong to someone else and do not show
 * Splash's own work. Replace them with Splash's photos (same file names work)
 * before the site goes live.
 */

/** Hero photo on the home page. */
export const heroImage: Photo & { mobile: { src: string; width: number; height: number } } = {
  src: "/assets/images/herobg.jpg",
  caption: "Hand washing a soapy car headlight with a sponge",
  kind: "exterior",
  width: 2400,
  height: 1600,
  // Portrait crop for phones: sharper there, and less than half the size.
  mobile: { src: "/assets/images/herobg-mobile.jpg", width: 1080, height: 1800 },
};

/** Gallery photos, grouped on the page by kind. Caption = alt text. */
export const photos: Photo[] = [
  { src: "/assets/images/image4.jpeg", caption: "Pressure rinse on the driveway", kind: "exterior", width: 735, height: 490 },
  { src: "/assets/images/image15.jpeg", caption: "Snow-foam pre-wash", kind: "exterior", width: 626, height: 417 },
  { src: "/assets/images/image8.jpeg", caption: "Foam wash around the headlights", kind: "exterior", width: 736, height: 491 },
  { src: "/assets/images/image11.jpeg", caption: "Hand-washing the wheels", kind: "exterior", width: 735, height: 490 },
  { src: "/assets/images/image7.jpeg", caption: "Muddy SUV, first rinse", kind: "exterior", width: 736, height: 1104 },
  { src: "/assets/images/image9.jpeg", caption: "Rinsing off the foam", kind: "exterior", width: 734, height: 408 },
  { src: "/assets/images/image5.jpeg", caption: "Wheel and tyre rinse", kind: "exterior", width: 735, height: 412 },
  { src: "/assets/images/image3.jpeg", caption: "Shampoo, mitts and microfibre kit", kind: "exterior", width: 736, height: 1104 },
  { src: "/assets/images/image13.jpeg", caption: "Interior steam cleaning", kind: "interior", width: 735, height: 413 },
  { src: "/assets/images/image1.jpeg", caption: "Seat and cabin vacuum", kind: "interior", width: 736, height: 1104 },
  { src: "/assets/images/image16.jpeg", caption: "Air-vent detailing", kind: "interior", width: 736, height: 981 },
  { src: "/assets/images/image6.jpeg", caption: "Motorcycle foam wash", kind: "bike", width: 736, height: 736 },
  { src: "/assets/images/image14.jpeg", caption: "Naked bike under foam", kind: "bike", width: 736, height: 552 },
  { src: "/assets/images/image12.jpeg", caption: "Adventure bike foam wash", kind: "bike", width: 735, height: 490 },
  { src: "/assets/images/image10.jpeg", caption: "Sports bike rinse", kind: "bike", width: 735, height: 490 },
  { src: "/assets/images/image17.jpeg", caption: "Bike wheel scrub", kind: "bike", width: 626, height: 417 },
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
