import type { Metadata } from "next";
import { company } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "Terms governing use of the MAPCI Global website.",
  path: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <section className="container-page py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Terms of Use</h1>
        <p className="mt-2 text-sm text-steel">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-8 space-y-8 text-sm leading-7 text-steel">
          <p>
            These Terms of Use govern your access to and use of the MAPCI Global Private Limited
            (&quot;MAPCI Global&quot;) website. By using this website, you agree to these terms.
          </p>

          <div>
            <h2 className="text-lg font-semibold text-ink">Website content</h2>
            <p className="mt-2">
              Content on this website — including product information, images, and company
              information — is provided for general informational purposes. Product specifications are
              confirmed on a per-order basis against your engineering drawing or sample, not from
              website content alone.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Enquiries and quotations</h2>
            <p className="mt-2">
              Submitting an enquiry or quote request through this website does not create a binding
              order. Orders and their terms are confirmed separately, directly between you and MAPCI
              Global.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Intellectual property</h2>
            <p className="mt-2">
              The MAPCI Global name, logo, and website content are the property of MAPCI Global Private
              Limited and may not be reproduced without permission.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Contact</h2>
            <p className="mt-2">
              Questions about these terms can be sent to{" "}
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
