import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center justify-center py-32 text-center">
      <span className="text-sm font-semibold uppercase tracking-wider text-accent">404</span>
      <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">Page not found</h1>
      <p className="mt-4 max-w-md text-steel">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Try the links below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
        >
          Back to Home
        </Link>
        <Link
          href="/our-products"
          className="inline-flex items-center justify-center rounded-md border border-ink-3/15 px-6 py-3 text-sm font-semibold text-ink hover:bg-mist"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
