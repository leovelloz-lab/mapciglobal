import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import Cta from "@/components/Cta";
import { products } from "@/lib/products";
import { company, processSteps, testingMethods, whyChooseUs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Forged & Machined Automotive Axle Shafts and Yokes",
  description:
    "MAPCI Global is a 100% export-oriented, employee-owned manufacturer of forged and fully machined automotive axle shafts and yokes, serving OEM and aftermarket buyers across the USA and Europe.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink">
        <div className="container-page grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Forging &amp; Machining Solutions
            </span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Future-Ready Forged &amp; Machined Driveline Components
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
              MAPCI Global is a 100% export-oriented manufacturer of forged and fully machined automotive
              axle shafts and yokes — a single integrated partner from raw forging to finished part,
              built to OEM standards for buyers across the USA and Europe.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact-us#enquiry"
                className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-accent-dark"
              >
                Request a Quote
              </Link>
              <Link
                href="/our-products"
                className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Explore Products
              </Link>
            </div>
          </div>
          <div className="relative aspect-[724/700] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/hero-products.jpg"
              alt="Forged and machined axle shafts, yokes, and flanges manufactured by MAPCI Global"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Value proposition */}
      <section className="container-page py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <SectionHeading
            eyebrow="About MAPCI Global"
            title="One integrated partner, from raw forging to finished part"
            description={
              'MAPCI Global is based in Mumbai, the commercial capital of India, with a team of manufacturing professionals bringing more than 20 years of industry experience. We deliver a 100% integrated solution under one roof — "raw forgings to fully machined parts" — so you work with a single accountable partner instead of coordinating multiple vendors.'
            }
          />
          <div className="lg:col-span-2 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="rounded-xl border border-ink-3/10 bg-mist p-6">
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product highlights */}
      <section className="bg-mist">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="What We Manufacture"
              title="Axle shafts and yokes, forged and machined to your specification"
            />
            <Link
              href="/our-products"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent hover:text-accent-dark"
            >
              View all products →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing / capability overview */}
      <section className="container-page py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[650/593] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/forging-press.jpg"
              alt="MAPCI Global forging press floor, forging a driveline component"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Manufacturing"
              title="Forging, heat treatment, machining, and induction hardening — under one roof"
              description="With more than 20 years of experience, the MAPCI team continually introduces improved production techniques through technology and automation. All aspects of axle shaft manufacturing are handled in-house, on CNC, VMC, and SPM machines."
            />
            <ul className="mt-6 space-y-3">
              {processSteps.map((step) => (
                <li key={step.title} className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="text-sm text-steel">
                    <span className="font-semibold text-ink">{step.title}.</span> {step.description}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/manufacturing"
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-dark"
            >
              See our full manufacturing process →
            </Link>
          </div>
        </div>
      </section>

      {/* Quality / process section */}
      <section className="bg-ink">
        <div className="container-page py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Quality"
                title="Every part checked at every stage, to OEM standards"
                description="Production is complemented by stringent quality checks at each step, supported by fully equipped metallurgy and metrology laboratories that work around the clock. MAPCI shafts are tested and certified before they ever leave the facility."
                dark
              />
              <ul className="mt-6 flex flex-wrap gap-3">
                {testingMethods.map((method) => (
                  <li
                    key={method}
                    className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-white/85"
                  >
                    {method}
                  </li>
                ))}
              </ul>
              <Link
                href="/quality"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-light"
              >
                See our full quality standards →
              </Link>
            </div>
            <div className="relative aspect-[670/475] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/furnace-forging.jpg"
                alt="MAPCI Global furnace forging a component ahead of machining"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Global export positioning */}
      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Global Supply"
          title="An export-ready manufacturing partner"
          description="A 100% export-oriented Tier-I supplier, shipping forged and fully machined driveline parts to buyers across the USA and Europe aftermarket."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {company.targetSegments.map((segment) => (
            <div key={segment} className="rounded-xl border border-ink-3/10 bg-mist p-6">
              <p className="text-sm font-semibold text-ink">{segment}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {company.exportMarkets.map((market) => (
            <span
              key={market}
              className="rounded-full bg-accent-light px-4 py-1.5 text-sm font-semibold text-accent-dark"
            >
              Exporting to {market}
            </span>
          ))}
        </div>
      </section>

      <Cta
        title="Ready to discuss your driveline component requirement?"
        description="Share your drawing, sample, or specification — our team will confirm feasibility, process, and lead time."
        primaryLabel="Request a Quote"
        primaryHref="/contact-us#enquiry"
        secondaryLabel="Contact Our Team"
        secondaryHref="/contact-us"
      />
    </>
  );
}
