import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import EnquiryForm from "@/components/EnquiryForm";
import { company } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with MAPCI Global — request a quote, share a drawing, or reach our team directly by phone or email.",
  path: "/contact-us",
});

const mapQuery = encodeURIComponent(`MAPCI Global, ${company.salesOffice.lines.join(", ")}`);

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Contact Us"
            title="Let's discuss your requirement"
            description="Reach out with a question, a drawing, or a quote request — our team reviews every enquiry personally and will respond with next steps."
            dark
          />
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-1">
            <ContactCard
              title="Call Us"
              value={company.phone}
              href={company.phoneHref}
            />
            <ContactCard title="Email Us" value={company.email} href={`mailto:${company.email}`} />
            <OfficeBlock label={company.salesOffice.label} lines={company.salesOffice.lines} mapsUrl={company.salesOffice.mapsUrl} />
            <OfficeBlock label={company.registeredOffice.label} lines={company.registeredOffice.lines} />

            <div className="overflow-hidden rounded-xl border border-ink-3/10">
              <iframe
                title="MAPCI Global Sales Office location"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div id="enquiry" className="scroll-mt-24 lg:col-span-2">
            <div className="rounded-2xl border border-ink-3/10 bg-mist p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-ink">Send an Enquiry</h2>
              <p className="mt-2 text-sm leading-6 text-steel">
                Fields marked with an asterisk are required. Attach a drawing if you have one — it helps
                us respond with an accurate quote faster.
              </p>
              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactCard({ title, value, href }: { title: string; value: string; href: string }) {
  return (
    <Link href={href} className="block rounded-xl border border-ink-3/10 bg-mist p-6 hover:border-accent/40">
      <span className="text-xs font-semibold uppercase tracking-wide text-accent">{title}</span>
      <span className="mt-1 block text-base font-semibold text-ink">{value}</span>
    </Link>
  );
}

function OfficeBlock({ label, lines, mapsUrl }: { label: string; lines: readonly string[]; mapsUrl?: string }) {
  return (
    <div className="rounded-xl border border-ink-3/10 bg-mist p-6">
      <span className="text-xs font-semibold uppercase tracking-wide text-accent">{label}</span>
      <p className="mt-1 text-sm leading-6 text-steel">
        {lines.map((line) => (
          <span key={line} className="block">{line}</span>
        ))}
      </p>
      {mapsUrl && (
        <Link href={mapsUrl} target="_blank" className="mt-2 inline-block text-sm font-semibold text-accent hover:text-accent-dark">
          View on map →
        </Link>
      )}
    </div>
  );
}
