import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import EnquiryForm from "@/components/EnquiryForm";
import { getProductBySlug, products } from "@/lib/products";
import { company, processSteps, testingMethods } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { productSchema, breadcrumbSchema } from "@/lib/schema";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return buildMetadata({
    title: product.name,
    description: product.description,
    path: `/our-products/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Our Products", path: "/our-products" },
              { name: product.name, path: `/our-products/${product.slug}` },
            ])
          ),
        }}
      />

      <nav aria-label="Breadcrumb" className="container-page pt-6 text-sm text-steel">
        <Link href="/" className="hover:text-accent">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/our-products" className="hover:text-accent">Our Products</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <section className="container-page py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
          <div className="relative aspect-[750/315] w-full overflow-hidden rounded-xl bg-mist">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">{product.category}</span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-base leading-7 text-steel">{product.description}</p>

            <div className="mt-8 rounded-xl border border-ink-3/10 bg-mist p-6">
              <h2 className="text-sm font-semibold text-ink">Specifications</h2>
              <p className="mt-2 text-sm leading-6 text-steel">
                Exact dimensions, spline configuration, and material grade are confirmed against your
                engineering drawing or sample, and delivered as per your customer-specific requirements.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
              >
                Request a Quote
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center rounded-md border border-ink-3/15 px-6 py-3 text-sm font-semibold text-ink hover:bg-mist"
              >
                Share Your Drawing
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page py-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-ink">Manufacturing Process</h2>
              <ol className="mt-5 space-y-4">
                {processSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-steel">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-xl font-bold text-ink">Quality &amp; Testing</h2>
              <ul className="mt-5 space-y-3">
                {testingMethods.map((method) => (
                  <li key={method} className="flex items-start gap-3 text-sm text-steel">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {method}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-6 text-steel">
                See the full lab equipment list and process detail on our{" "}
                <Link href="/quality" className="font-semibold text-accent hover:text-accent-dark">
                  Quality
                </Link>{" "}
                page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className="text-xl font-bold text-ink">Typical Applications</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-steel">
          MAPCI driveline components are supplied for use across:
        </p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {company.targetSegments.map((segment) => (
            <li
              key={segment}
              className="rounded-full border border-ink-3/15 bg-mist px-4 py-1.5 text-sm font-medium text-ink"
            >
              {segment}
            </li>
          ))}
        </ul>
      </section>

      {related.length > 0 && (
        <section className="container-page pb-14">
          <SectionHeading title={`More ${product.category}`} />
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <section id="enquiry" className="bg-mist">
        <div className="container-page py-16">
          <div className="mx-auto max-w-2xl">
            <SectionHeading
              eyebrow="Enquiry"
              title={`Request a quote for ${product.name}`}
              description="Share your requirement and, if you have one, a drawing or sample reference — our team will confirm feasibility and lead time."
            />
            <div className="mt-8 rounded-2xl border border-ink-3/10 bg-paper p-6 sm:p-8">
              <EnquiryForm defaultProduct={product.name} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
