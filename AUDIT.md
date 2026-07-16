# Content Audit — Legacy Site vs. Rebuild

Source: Wayback Machine captures of mapciglobal.com, Dec 2021 – Dec 2024 (the live domain no
longer resolves; the archive is the only surviving copy). Full capture history was pulled via
the Wayback CDX API — exactly 4 real content pages ever existed (`/`, `/about-us`,
`/our-products`, `/contact-us`); everything else below is either preserved from one of those
four pages or a new, clearly-additive page.

## Pages

| Legacy URL | Legacy content | New URL | Status |
|---|---|---|---|
| `/` | Hero, mission, vision, offices, contact | `/` | **Preserved** — rebuilt with same facts, expanded with product highlights, capability/quality previews, and export positioning |
| `/about-us` | Who We Are, What We Offer, offices | `/about-us` | **Preserved** — full text retained (lightly copy-edited), plus the "100% Employee-Owned" fact given its own section |
| `/our-products` | Our Technologies, Our Testing, 12-image gallery (7 recovered) | `/our-products` | **Preserved** as category listing; content split out into dedicated `/manufacturing` and `/quality` pages (see below) with the original URL kept for the product grid |
| `/contact-us` | Contact form, offices | `/contact-us` | **Preserved** — same offices/phone/email, form expanded to capture company/product/quantity/file per the new spec |
| *(new)* | *(none — content existed embedded in `/our-products`)* | `/our-products/[slug]` × 7 | **Added** — one detail page per real, individually-labeled product photo recovered from the archive |
| *(new)* | *(none — "Our Technologies" text lived inside `/our-products`)* | `/manufacturing` | **Added** — expands that same real content into its own page |
| *(new)* | *(none — "Our Testing" text lived inside `/our-products`)* | `/quality` | **Added** — expands that same real content into its own page |
| *(new)* | Footer text mentioned "Terms of use / Privacy Policy" as dead labels, no real pages existed | `/privacy-policy`, `/terms-of-use` | **Added** — generic boilerplate; **needs legal review before launch** (see README) |

No redirects were required: every legacy URL kept its exact path, and every new URL is additive.

## Content facts

| Fact | Source | Where it lives now |
|---|---|---|
| Hero headline "Discover the Future-ready Forging and Machining Solutions" | Baked into `ban1.png` on the homepage | Rewritten as real H1 text on `/` |
| "100% integrated solution under one roof — raw forgings to fully machined parts" | Homepage body copy | `/` value proposition section |
| Mission / Vision statements | Homepage | Folded into `/` "Why Choose Us" + `/about-us` |
| Target segments (heavy/light trucks, agri/tractors, off-road, oil & gas rigs) | Homepage slider caption | `/`, every product detail page, `lib/content.ts: company.targetSegments` |
| Export markets: USA, Europe aftermarket | Homepage | `/`, `lib/content.ts: company.exportMarkets` |
| "Who We Are" / "What We Offer" (Tier-I supplier, driveline specialty list, CNC/VMC/SPM) | `/about-us` | `/about-us`, verbatim facts retained |
| "100% Employee-Owned" (EOC) | `/about-us` | `/about-us` (dedicated section), `lib/content.ts: whyChooseUs` |
| "Our Technologies" (Forging, Heat Treatment, Machining, Induction Hardening) | `/our-products` | `/manufacturing`, `/`, every product detail page — `lib/content.ts: processSteps` |
| "Our Testing" (Ultrasonic/Hardness/Magnaflux, equipment list) | `/our-products` | `/quality`, `/`, every product detail page — `lib/content.ts: testingMethods`, `testingEquipment` |
| "Our Promise and Our Service" (baked into `ban2.png`) | Homepage image | Real text on `/manufacturing`, typos corrected |
| "Our Capabilities" (baked into `ban3.png`) | Homepage image | Real text on `/quality`, typos corrected |
| Sales Office address (Thane) | All 4 pages | Footer, `/about-us`, `/contact-us`, `lib/content.ts` |
| Registered Office address (Ajmer) | All 4 pages | Footer, `/about-us`, `/contact-us`, `lib/content.ts` |
| Phone +91 22 4974 3499 | All 4 pages | Header (mobile), Footer, `/contact-us` |
| Email support@mapciglobal.com | All 4 pages | Footer, `/contact-us` |
| Google Maps location link (`g.page/lodha-amara`) | Homepage top bar | `/about-us`, `/contact-us` |

## Products

| Legacy image | Real caption baked into image | New product page |
|---|---|---|
| `pic-2.png` | Straight Axle Shafts | `/our-products/straight-axle-shafts` |
| `pic-5.png` | Assembled Axle Shafts | `/our-products/assembled-axle-shafts` |
| `pic-6.png` | Light Duty Axle Shafts | `/our-products/light-duty-axle-shafts` |
| `pic-7.png` | Medium Duty Axle Shafts | `/our-products/medium-duty-axle-shafts` |
| `pic-9.png` | Tandem Axle Shafts | `/our-products/tandem-axle-shafts` |
| `pic-10.png` | Slip Yokes | `/our-products/slip-yokes` |
| `pic-12.png` | Truck Flange Yokes | `/our-products/truck-flange-yokes` |
| `pic-1.png`, `pic-3.png`, `pic-4.png`, `pic-8.png`, `pic-11.png` | Unknown — never archived | **Not recreated.** These 5 of the original 12 gallery images were never captured by the Wayback Machine and are genuinely lost. Per the brief's instruction not to invent content, no placeholder products were fabricated for these slots. |

No per-product dimensions, load ratings, or numeric specifications were invented — the source
site never published any. Every product page instead states that exact specs are confirmed
against the buyer's drawing, which mirrors the original site's own "as per customer specific
requirements" language.

## Dropped (not carried forward)

| Legacy element | Reason dropped |
|---|---|
| Social icons (Facebook, Google+, Twitter, LinkedIn) linking to `#!` | Dead links left over from the generic Bootstrap loan-company template the old site was built on — not real MAPCI social profiles. Presenting them as real would be fabricating a social presence that doesn't exist. |
| Footer "Signup Our Newsletter" form posting to `newsletter.php` | Same generic template leftover; `newsletter.php` never existed as working functionality. |
| Site search bar | Cosmetic template feature, never functional (no search index existed on a 4-page site). |

## Images

All photography used is real MAPCI source material recovered from the archive — no stock or
AI-generated imagery was introduced. Source images had old cyan template backgrounds and
baked-in captions; these were cropped out with Pillow to isolate the authentic photography,
and the captions were re-set as real HTML text (better for accessibility and SEO than text
baked into an image). See `README.md` for the processed file list.
