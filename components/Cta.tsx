import Link from "next/link";

type Props = {
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function Cta({ title, description, primaryLabel, primaryHref, secondaryLabel, secondaryHref }: Props) {
  return (
    <section className="bg-ink">
      <div className="container-page py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-balance">{title}</h2>
            {description && <p className="mt-3 text-white/70 leading-7">{description}</p>}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-accent-dark transition-colors"
            >
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
