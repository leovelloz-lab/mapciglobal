import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import Cta from "@/components/Cta";
import { products, productCategories } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Products",
  description:
    "Forged and fully machined axle shafts and yokes from MAPCI Global — straight, assembled, light, medium, and tandem duty axle shafts, plus slip yokes and truck flange yokes.",
  path: "/our-products",
});

export default function ProductsPage() {
  return (
    <>
      <section className="bg-ink">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Our Products"
            title="Forged axle shafts and yokes, machined to your requirement"
            description="Every part starts as a forging and is fully machined in-house — the same integrated process, from raw billet to finished component, across the full range below."
            dark
          />
        </div>
      </section>

      {productCategories.map((category) => {
        const items = products.filter((p) => p.category === category);
        return (
          <section key={category} className="container-page py-16">
            <h2 className="text-2xl font-bold text-ink">{category}</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>
        );
      })}

      <section className="container-page pb-16">
        <div className="rounded-2xl border border-ink-3/10 bg-mist p-8 sm:p-10">
          <h2 className="text-xl font-bold text-ink">How every part is made</h2>
          <p className="mt-3 max-w-2xl text-steel leading-7">
            Forging, Heat Treatment, Machining, and Induction Hardening — all under one roof. See the
            full process and the quality checks every part passes before dispatch.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/manufacturing"
              className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-2"
            >
              See our manufacturing process
            </Link>
            <Link
              href="/quality"
              className="inline-flex items-center justify-center rounded-md border border-ink-3/15 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white"
            >
              See our quality standards
            </Link>
          </div>
        </div>
      </section>

      <Cta
        title="Have a drawing ready?"
        description="Share your drawing or sample and our team will confirm feasibility, process, and lead time."
        primaryLabel="Share Your Drawing"
        primaryHref="/contact-us#enquiry"
        secondaryLabel="Discuss Your Requirement"
        secondaryHref="/contact-us#enquiry"
      />
    </>
  );
}
