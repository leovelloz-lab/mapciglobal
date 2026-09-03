import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/content";
import { products } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="MAPCI Global" width={40} height={40} />
              <span className="text-lg font-bold">MAPCI Global</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/60">
              A 100% export-oriented, employee-owned manufacturer of forged and fully machined
              automotive axle shafts and yokes, based in Mumbai, India.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/50">Company</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="text-white/80 hover:text-accent">Home</Link></li>
              <li><Link href="/about-us" className="text-white/80 hover:text-accent">About Us</Link></li>
              <li><Link href="/manufacturing" className="text-white/80 hover:text-accent">Manufacturing</Link></li>
              <li><Link href="/quality" className="text-white/80 hover:text-accent">Quality</Link></li>
              <li><Link href="/contact-us" className="text-white/80 hover:text-accent">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/50">Products</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/our-products/${p.slug}`} className="text-white/80 hover:text-accent">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/50">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <a href={company.phoneHref} className="hover:text-accent">{company.phone}</a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-accent">{company.email}</a>
              </li>
              <li className="pt-2 text-white/60">
                <span className="block font-medium text-white/80">{company.salesOffice.label}</span>
                {company.salesOffice.lines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} MAPCI Global Private Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-accent">Privacy Policy</Link>
            <Link href="/terms-of-use" className="hover:text-accent">Terms of Use</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-ink-2 py-5 text-center">
        <p className="text-base">
          <span className="font-bold text-white">Powered by </span>
          <a
            href="https://www.gocatalyst.net"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-blue-400 underline underline-offset-2 hover:text-blue-300"
          >
            www.gocatalyst.net
          </a>
        </p>
      </div>
    </footer>
  );
}
