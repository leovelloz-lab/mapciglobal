import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/our-products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-ink-3/10 bg-paper shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-[750/315] w-full overflow-hidden bg-mist">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold uppercase tracking-wide text-accent">{product.category}</span>
        <h3 className="mt-2 text-lg font-bold text-ink">{product.name}</h3>
        <p className="mt-2 text-sm leading-6 text-steel">{product.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-accent">
          View details
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path
              d="M1 5H13M13 5L9 1M13 5L9 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
