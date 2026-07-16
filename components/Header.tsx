"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/products";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact-us" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-3/10 bg-paper/95 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="MAPCI Global home">
          <Image src="/images/logo.png" alt="MAPCI Global" width={44} height={44} priority />
          <span className="hidden sm:block text-lg font-bold tracking-tight text-ink">
            MAPCI <span className="text-accent">Global</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          <Link href="/" className="px-4 py-2 text-sm font-medium text-ink hover:text-accent transition-colors">
            Home
          </Link>
          <Link
            href="/about-us"
            className="px-4 py-2 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            About Us
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <Link
              href="/our-products"
              className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-ink hover:text-accent transition-colors"
            >
              Products
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
            {productsOpen && (
              <div className="absolute left-0 top-full w-72 rounded-lg border border-ink-3/10 bg-paper p-2 shadow-xl">
                {products.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/our-products/${p.slug}`}
                    className="block rounded-md px-3 py-2 text-sm text-ink hover:bg-mist hover:text-accent transition-colors"
                  >
                    {p.name}
                  </Link>
                ))}
                <div className="mt-1 border-t border-ink-3/10 pt-1">
                  <Link
                    href="/our-products"
                    className="block rounded-md px-3 py-2 text-sm font-semibold text-accent hover:bg-mist"
                  >
                    View all products →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/manufacturing"
            className="px-4 py-2 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            Manufacturing
          </Link>
          <Link href="/quality" className="px-4 py-2 text-sm font-medium text-ink hover:text-accent transition-colors">
            Quality
          </Link>
          <Link
            href="/contact-us"
            className="px-4 py-2 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact-us#enquiry"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-dark transition-colors"
          >
            Request a Quote
          </Link>
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-ink"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path
                  d="M3 6H21M3 12H21M3 18H21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-3/10 bg-paper">
          <nav className="container-page flex flex-col py-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 text-base font-medium text-ink hover:bg-mist"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-steel-light">
              Products
            </div>
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/our-products/${p.slug}`}
                className="rounded-md px-5 py-2 text-sm text-ink hover:bg-mist"
                onClick={() => setMobileOpen(false)}
              >
                {p.name}
              </Link>
            ))}
            <Link
              href="/contact-us#enquiry"
              className="mt-3 inline-flex items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              Request a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
