import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import Cta from "@/components/Cta";
import { testingMethods, testingEquipment } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Quality",
  description:
    "MAPCI Global parts are Ultrasonic, Hardness, and Magnaflux tested, and dimensionally certified prior to dispatch — backed by fully equipped metallurgy and metrology laboratories.",
  path: "/quality",
});

export default function QualityPage() {
  return (
    <>
      <section className="bg-ink">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Quality"
            title="Our Testing"
            description="Production is complemented by stringent quality checks at each step of the process, supported by fully equipped metallurgy and metrology laboratories that work around the clock to ensure product quality is maintained to OEM standards."
            dark
          />
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[670/475] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/furnace-forging.jpg"
              alt="MAPCI Global furnace forging ahead of machining and testing"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ink">Our Capabilities</h2>
            <p className="mt-4 text-base leading-7 text-steel">
              Manufacturing at MAPCI Global is complemented by stringent quality checks at every step.
              Our customers have peace of mind knowing that MAPCI Global shafts are Ultrasonic, Hardness,
              and Magnaflux tested, and dimensionally certified prior to dispatch.
            </p>
            <ul className="mt-6 space-y-3">
              {testingMethods.map((method) => (
                <li key={method} className="flex items-start gap-3 text-sm text-steel">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {method}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page py-16">
          <SectionHeading
            eyebrow="Laboratory Equipment"
            title="Facilities that back every certification"
            description="Our metallurgy and metrology laboratories run around the clock, using:"
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testingEquipment.map((tool) => (
              <div key={tool} className="rounded-lg border border-ink-3/10 bg-paper px-5 py-4">
                <span className="text-sm font-medium text-ink">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta
        title="Need certification documentation with your order?"
        description="Let us know your testing and documentation requirements when you share your drawing."
        primaryLabel="Discuss Your Requirement"
        primaryHref="/contact-us#enquiry"
        secondaryLabel="View Products"
        secondaryHref="/our-products"
      />
    </>
  );
}
