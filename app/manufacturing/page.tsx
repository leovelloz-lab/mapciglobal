import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import Cta from "@/components/Cta";
import { processSteps } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Manufacturing",
  description:
    "Forging, heat treatment, machining, and induction hardening — MAPCI Global's fully integrated manufacturing process, run on CNC, VMC, and SPM machines.",
  path: "/manufacturing",
});

export default function ManufacturingPage() {
  return (
    <>
      <section className="bg-ink">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Manufacturing"
            title="Our Technologies"
            description="With more than 20 years of experience, the MAPCI team is constantly introducing new and improved production techniques through technology and automation. MAPCI Global offers a fully integrated solution under one roof — every aspect of axle shaft manufacturing, from forging through induction hardening, is the key to consistent part quality."
            dark
          />
        </div>
      </section>

      <section className="container-page py-16">
        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-ink-3/10 bg-mist p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
                {i + 1}
              </span>
              <h2 className="mt-4 text-base font-semibold text-ink">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-steel">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-mist">
        <div className="container-page py-16">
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
              <h2 className="text-2xl font-bold text-ink">Our Promise and Our Service</h2>
              <p className="mt-4 text-base leading-7 text-steel">
                Armed with an experienced talent pool of engineers, and the advantage of being situated
                in the commercial capital of India, MAPCI Global leverages a unique position to offer
                engineering services alongside our products — supporting select international customers
                with new product development and on-time delivery of quality parts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-ink">Equipment</h2>
            <p className="mt-4 text-base leading-7 text-steel">
              Machining is carried out on CNC, VMC, and SPM machines — world-class production equipment
              that lets us hold tight tolerances at volume while machining to each customer&apos;s specific
              requirements.
            </p>
          </div>
          <div className="relative aspect-[670/475] w-full overflow-hidden rounded-2xl lg:order-first">
            <Image
              src="/images/furnace-forging.jpg"
              alt="MAPCI Global furnace forging a component ahead of machining"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Cta
        title="Ready to talk through your part?"
        description="Share your drawing and our team will confirm feasibility, process, and lead time."
        primaryLabel="Share Your Drawing"
        primaryHref="/contact-us#enquiry"
        secondaryLabel="See Our Quality Standards"
        secondaryHref="/quality"
      />
    </>
  );
}
