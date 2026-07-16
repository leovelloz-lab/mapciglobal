import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Cta from "@/components/Cta";
import { company, whyChooseUs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "MAPCI Global is a 100% export-oriented, employee-owned Tier-I supplier of forged and fully machined driveline components, based in Mumbai, India.",
  path: "/about-us",
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="About Us"
            title="A Tier-I manufacturing partner for driveline components"
            dark
          />
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-ink">Who We Are</h2>
            <p className="mt-4 text-base leading-7 text-steel">
              MAPCI Global is a manufacturer of automotive and heavy industry performance parts, based in
              Mumbai, the commercial capital of India. Over more than 20 years, the team has developed a
              range of driveline components engineered for reliability in demanding applications.
            </p>
            <p className="mt-4 text-base leading-7 text-steel">
              Every component is thoroughly tested before it reaches you, so you can rely on consistent
              quality standards and manufacturing technology shipment after shipment — each part adding
              to the overall performance of the vehicle or machine it becomes part of.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ink">What We Offer</h2>
            <p className="mt-4 text-base leading-7 text-steel">
              MAPCI Global is a 100% export-oriented Tier-I supplier of forgings and machined parts to the
              automobile and heavy industry. Our capabilities encompass fully machined forgings, with a
              specialty in driveline components:
            </p>
            <ul className="mt-4 space-y-2">
              {[
                "Spline Shafts",
                "Drive Yokes",
                "Yoke Shafts, with and without splines",
                "Oil & gas rig equipment",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-steel">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-7 text-steel">
              Production runs on world-class CNC, VMC, and SPM machines, with 100% quality inspection at
              every stage — delivered at competitive prices to your customer-specific requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page py-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Ownership</span>
            <h2 className="mt-2 text-3xl font-bold text-ink">100% Employee-Owned</h2>
            <p className="mt-5 text-base leading-7 text-steel">
              MAPCI is proud to operate as an Employee-Owned Company (EOC). Being employee-owned gives our
              people stable careers and a direct stake in the business — a motivating atmosphere where
              employees feel invested in coming to work every day. It means everyone on the floor shares
              directly in the growth and success of the parts they build, which is exactly the kind of
              accountability we want standing behind every shipment.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <SectionHeading eyebrow="Why Buyers Choose Us" title="What that ownership adds up to" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {whyChooseUs.map((item) => (
            <div key={item.title} className="rounded-xl border border-ink-3/10 bg-mist p-6">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-steel">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <OfficeCard label={company.salesOffice.label} lines={company.salesOffice.lines} mapsUrl={company.salesOffice.mapsUrl} />
          <OfficeCard label={company.registeredOffice.label} lines={company.registeredOffice.lines} />
        </div>
      </section>

      <Cta
        title="Want to see the full manufacturing process?"
        description="From forging through machining to final inspection — walk through how every part is made."
        primaryLabel="View Manufacturing"
        primaryHref="/manufacturing"
        secondaryLabel="Contact Our Team"
        secondaryHref="/contact-us"
      />
    </>
  );
}

function OfficeCard({ label, lines, mapsUrl }: { label: string; lines: readonly string[]; mapsUrl?: string }) {
  return (
    <div className="rounded-xl border border-ink-3/10 bg-paper p-6">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">{label}</h3>
      <p className="mt-2 text-sm leading-6 text-steel">
        {lines.map((line) => (
          <span key={line} className="block">{line}</span>
        ))}
      </p>
      {mapsUrl && (
        <Link href={mapsUrl} target="_blank" className="mt-3 inline-block text-sm font-semibold text-accent hover:text-accent-dark">
          View on map →
        </Link>
      )}
    </div>
  );
}
