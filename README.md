# MAPCI Global Website

A rebuild of MAPCI Global Private Limited's B2B site, built from the content of the
original mapciglobal.com (whose domain no longer resolves — this rebuild is sourced entirely
from Wayback Machine captures). See [`AUDIT.md`](./AUDIT.md) for a full content-preservation
audit against the original site.

Stack: **Next.js (App Router, static generation)**, **TypeScript**, **Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Project structure

- `app/` — one route per page (App Router). `app/our-products/[slug]/page.tsx` generates a
  static page per product from `lib/products.ts`.
- `components/` — `Header`, `Footer`, `EnquiryForm`, `ProductCard`, `SectionHeading`, `Cta`.
- `lib/content.ts` — every company fact used on the site (addresses, phone, process steps,
  testing methods, etc.), sourced from the archived original site. Edit facts here, not
  inline in pages.
- `lib/products.ts` — the product catalog (7 real products recovered from the archive).
- `lib/seo.ts`, `lib/schema.ts` — metadata and JSON-LD helpers.
- `public/images/` — real MAPCI photography, cropped/cleaned from the archived source images
  (old cyan template backgrounds and baked-in captions removed; captions are now real HTML
  text for accessibility and SEO).

## Environment variables

Set `NEXT_PUBLIC_SITE_URL` in a `.env.local` file (or your hosting provider's env settings)
to the real production domain once you have one, e.g.:

```
NEXT_PUBLIC_SITE_URL=https://www.mapciglobal.com
```

This drives canonical URLs, Open Graph tags, and `sitemap.xml`/`robots.txt`. It defaults to
`https://www.mapciglobal.com` (the company's original domain) if unset.

## Connecting the enquiry form

The enquiry form (used on the Contact page and every product page) is fully built —
validation, file upload input, product pre-selection — but **`app/api/enquiry/route.ts` is a
placeholder**. It currently validates the submission and returns success without sending an
email, notifying a CRM, or storing the uploaded file anywhere. Before launch, wire it up to a
real provider. Two straightforward options:

1. **Email delivery** — sign up for [Resend](https://resend.com) or SendGrid, add their SDK,
   and send the form fields (plus the uploaded file as an attachment) to your sales inbox from
   inside the `POST` handler.
2. **Forms-as-a-service** — point the form's `fetch` call in `components/EnquiryForm.tsx` at a
   service like Formspree or Getform instead, which can also handle file uploads and email
   delivery without you writing backend code.

Either way, the only file that needs to change is `app/api/enquiry/route.ts` (and, if you pick
option 2, the fetch URL in `components/EnquiryForm.tsx`).

## Legal pages

`/privacy-policy` and `/terms-of-use` are generic, non-industry-specific boilerplate — the
original site referenced these labels in its footer but never had real pages behind them.
**Have these reviewed by legal counsel before launch**, especially if you plan to operate in
markets with specific data-protection requirements (e.g. GDPR in the EU).

## Deployment

This is a standard static-first Next.js app — it deploys to Vercel, Netlify, or any Node
hosting with zero extra configuration. Run `npm run build` to verify a clean production build
before deploying.
