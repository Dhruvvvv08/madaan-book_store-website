# Madaan Book Store

Website for Madaan Book Store, a book and stationery shop in Shiv Market, Jangpura, New Delhi. Built with Next.js (App Router), JavaScript and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm start
```

## Before going live

1. Set `NEXT_PUBLIC_SITE_URL` to the live domain (see `.env.example`), then build. Without it, canonical URLs point to localhost. On Vercel, the project's production domain is used if this isn't set.
2. Fill in the `null` fields in `src/data/business.js`: opening hours and coordinates. Buttons, the contact page and structured data update from there.
3. The map preview uses the shop’s Google Maps listing. Check that its name, address, phone and pin are correct.
4. Ask the shop to check the item lists in `src/data/pages.js` and `src/data/products.js`.
5. Replace the illustrative photos in `public/images` with the shop's own.
6. Add genuine reviews, with permission, to `src/data/testimonials.js`.
7. Claim the shop's existing Google listing (Google Business Profile), give it exactly the same name, address and phone, and submit `/sitemap.xml` in Google Search Console.

## Structure

- `src/app`: pages, metadata, `sitemap.js`, `robots.js`, 404
- `src/components`: reusable UI
- `src/data`: business details and page content
- `src/lib/seo.js`: metadata and JSON-LD helpers

## Image credits

Photographs are CC0 (public domain) images from rawpixel.com, found through Openverse. They are illustrative and do not show the shop.
