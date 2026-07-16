import type { Metadata } from "next";
import { company } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How MAPCI Global collects, uses, and protects information submitted through this website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="container-page py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Privacy Policy</h1>
        <p className="mt-2 text-sm text-steel">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-8 space-y-8 text-sm leading-7 text-steel">
          <p>
            This Privacy Policy explains how MAPCI Global Private Limited (&quot;MAPCI Global&quot;,
            &quot;we&quot;, &quot;us&quot;) handles information submitted through this website, including
            our enquiry and quote request forms.
          </p>

          <div>
            <h2 className="text-lg font-semibold text-ink">Information we collect</h2>
            <p className="mt-2">
              When you submit an enquiry or quote request, we collect the information you provide
              directly, which may include your name, company name, email address, phone number, product
              of interest, quantity, message, and any drawing or reference file you choose to upload.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">How we use it</h2>
            <p className="mt-2">
              We use this information solely to respond to your enquiry, prepare a quotation, and
              communicate with you about your requirement. We do not sell or rent your information to
              third parties.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Files you share with us</h2>
            <p className="mt-2">
              Drawings or reference files you upload are used only to evaluate and respond to your
              enquiry.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Contacting us about your data</h2>
            <p className="mt-2">
              To ask a question about this policy or about information you&apos;ve submitted to us,
              contact us at{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-accent hover:text-accent-dark">
                {company.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
