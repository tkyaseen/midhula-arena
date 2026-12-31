# Midhula Farm Hut homepage

A polished, fish-first homepage built with Next.js App Router, TypeScript, Tailwind CSS, `next/image`, and `next/font`. It has no custom backend or API.

## What the homepage includes

- A real-photo hero with direct WhatsApp and fish-browsing actions.
- A responsive, filterable showcase of six featured fish with confirmed pair prices.
- An expandable catalog containing all 37 approved price groups and WhatsApp links for each variety.
- A short ordering guide, supplied farm photography, and locally hosted Instagram tiles linked to the supplied profile.
- A prefilled WhatsApp enquiry builder, visit details, Google Maps directions, and a sticky WhatsApp action on small screens.
- English navigation/CTA labels with an optional Malayalam mode. Descriptive copy and the tagline remain English.

## Run locally

```bash
npm ci
npm run dev
```

Production check:

```bash
npm run typecheck
npm run build
npm run start
```

## Content and asset notes

- All photography and video are derived from the supplied Midhula assets; no stock or AI-generated fish imagery is used.
- Pair prices are the user-confirmed list in `src/data/site.ts`. **Iovary green has no supplied visible price and is labelled “Price not supplied”.**
- Malayalam mode is limited to navigation and CTA labels. Descriptive copy, product names, alt text, and the tagline remain English.
- Unconfirmed ratings, follower counts, founder names, delivery times, charges, and delivery guarantees are not published.
- No dedicated usable farm/pond, founder/family, packing/oxygen-bag, courier/transport, or delivery-received photographs were supplied. The ordering section uses the supplied fish-in-net photograph; courier wording only invites the customer to ask the farm and does not assert availability or service terms.
- Instagram tiles use six supplied images locally and link only to the supplied profile; no individual post URLs were invented.

## Vercel deployment

1. Push this project to a Git repository and import it in Vercel. If the repository contains the `midhula-farm-hut` folder, set that folder as the Vercel root directory.
2. Use the Next.js framework preset and the default Next.js build/output settings. The build command is `npm run build`.
3. In **Project Settings → Environment Variables**, set for Production (and Preview if needed):

   ```text
   NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
   ```

   Replace the hostname with the actual Vercel deployment URL. This value is used for absolute Open Graph and LocalBusiness schema URLs and is applied at build time, so redeploy after changing it.
4. Deploy and verify the public homepage, `title`, meta description, Open Graph tags, and:

   ```text
   https://your-project.vercel.app/assets/og-image.jpg
   ```

   Also check the WhatsApp, Google Maps, and Instagram links.

The metadata code can also infer Vercel production/preview host variables, but setting `NEXT_PUBLIC_SITE_URL` explicitly makes the canonical social URL clear.

## Final local validation

Validated against the final production build on 2026-12-30:

- TypeScript and `next build` passed.
- Mobile Lighthouse: **94 performance, 100 accessibility, 100 best practices, 100 SEO**; cumulative layout shift was **0**.
- Browser checks at 390px and 1440px found no horizontal overflow, broken visible images, missing anchors, invalid WhatsApp links, page errors, or failed requests.
- Filters, all 37 price rows, the prefilled enquiry message, mobile navigation, Malayalam navigation/CTA switching, and reduced-motion behavior passed.
- No horizontal overflow occurred at 360, 390, 430, 768, 900, 1024, 1100, or 1440px.

A public Vercel deployment is not verified by these local checks. Verify the actual deployment URL and its Open Graph image after deploying.
