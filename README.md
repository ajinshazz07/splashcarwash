# Splash Mobile Car Detailing website

Five-page site from Brandvaro quotation QT-2026-003: Home, About, Services,
Gallery, Contact and booking. Next.js (App Router) exported as static files,
so it runs on any ordinary web hosting.

## Run it
```
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out — upload the contents of out/ to the hosting
```

`out/` includes a hidden `.htaccess` (https redirect, 404 page, caching, compression)
for Apache/LiteSpeed hosts such as cPanel or Hostinger. Make sure it is uploaded too —
some file managers hide dot-files. Switch on the host's free SSL before going live.

## Fill in Splash's details
Everything the client supplies is in **`src/content/site.ts`**. Lines marked `TODO` are placeholders:

- [ ] Phone, WhatsApp number (digits with 91), email, hours
- [ ] City, service areas, map search text
- [ ] Domain (`url`) once bought — used for SEO, sitemap and robots.txt
- [ ] Instagram / Facebook links
- [ ] Package names, inclusions and **prices** (`null` shows "Ask for price")
- [ ] Add-on prices
- [ ] Brand story, products/equipment actually used, team members
- [ ] Real customer reviews (the reviews section stays hidden while empty — never add made-up ones)
- [ ] Google reviews link, once the Google Business Profile exists
- [ ] Logo: put it in `public/assets/logo/` and swap `src/components/logo.tsx`; also replace the
      icons (`src/app/favicon.ico`, `icon.svg`, `apple-icon.png`) and the share image
      (`src/app/opengraph-image.png`, `twitter-image.png`, 1200×630)
- [ ] Before/after photos: put them in `public/assets/images/` and list them in `gallery` (until then a drawn car is shown)
      — mark each `exterior` or `interior`; the Gallery page groups them under those headings
- [ ] Happy customer car photos: put them in `public/assets/images/` and list them in `customerCars`
      (the "Happy customers" section appears once the list has a photo)

## Where files go
| Folder | Put here | Used in the site as |
|---|---|---|
| `public/assets/logo/` | Splash logo files (SVG or PNG, light and dark versions) | `/assets/logo/splash-logo.svg` |
| `public/assets/images/` | Photos: before/after pairs, customer cars, van and team | `/assets/images/swift-before.jpg` |
| `public/assets/icons/` | Small icons, e.g. service or badge icons | `/assets/icons/foam.svg` |

The browser tab and home-screen icons are different: Next.js reads them from
`src/app/` (`favicon.ico`, `icon.svg`, `apple-icon.png`), as is the share
image (`opengraph-image.png`). Replace those files in place.

Use lower-case file names with dashes and no spaces (`swift-before.jpg`).
Photos: JPG or WebP, about 1600 px wide and under 400 KB each, so pages stay fast.

## How booking works
No server: the booking form and every "Book" button open WhatsApp with the
details filled in. Online booking with payment is a separate upgrade (quotation section 8).

## Design notes
- Colours (water and wax): rinse `#F3F8FB`, ink `#102431`, splash `#0B7BE5`, foam `#BFEAF7`, wax `#FFD23F` (booking buttons only).
- Type: Archivo; headlines use its expanded width.
- The one bold element is the before/after slider (hero sweep plays once; skipped with reduced motion).

## SEO
Per-page titles and descriptions, local keywords, `sitemap.xml`, `robots.txt`,
and LocalBusiness (AutoWash) structured data. After launch: submit the sitemap
in Google Search Console.
