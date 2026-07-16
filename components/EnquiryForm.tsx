"use client";

import { useState, type FormEvent } from "react";
import { products } from "@/lib/products";

type Status = "idle" | "submitting" | "success" | "error";

export default function EnquiryForm({ defaultProduct }: { defaultProduct?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    // Capture the form element before the `await` — React nulls out
    // event.currentTarget once the synchronous part of the handler finishes.
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-accent/30 bg-accent-light/40 p-8 text-center">
        <h3 className="text-lg font-bold text-ink">Enquiry received</h3>
        <p className="mt-2 text-sm leading-6 text-steel">
          Thank you for reaching out. Our team reviews every enquiry personally and will get back to you
          with next steps.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-accent hover:text-accent-dark"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" encType="multipart/form-data">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="name" required>
          <input id="name" name="name" type="text" required className={inputClass} autoComplete="name" />
        </Field>
        <Field label="Company" htmlFor="company" required>
          <input id="company" name="company" type="text" required className={inputClass} autoComplete="organization" />
        </Field>
        <Field label="Email" htmlFor="email" required>
          <input id="email" name="email" type="email" required className={inputClass} autoComplete="email" />
        </Field>
        <Field label="Phone" htmlFor="phone" required>
          <input id="phone" name="phone" type="tel" required className={inputClass} autoComplete="tel" />
        </Field>
        <Field label="Product" htmlFor="product">
          <select id="product" name="product" defaultValue={defaultProduct ?? ""} className={inputClass}>
            <option value="">Select a product (optional)</option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="Other / Custom Requirement">Other / Custom Requirement</option>
          </select>
        </Field>
        <Field label="Quantity" htmlFor="quantity">
          <input id="quantity" name="quantity" type="text" placeholder="e.g. 500 pcs / month" className={inputClass} />
        </Field>
      </div>

      <Field label="Drawing or Reference File" htmlFor="file">
        <input
          id="file"
          name="file"
          type="file"
          accept=".pdf,.dwg,.dxf,.step,.stp,.png,.jpg,.jpeg"
          className="block w-full text-sm text-steel file:mr-4 file:rounded-md file:border-0 file:bg-mist file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink hover:file:bg-ink-3/10"
        />
        <p className="mt-1 text-xs text-steel-light">PDF, DWG, DXF, STEP, or image files up to 10&nbsp;MB.</p>
      </Field>

      <Field label="Message" htmlFor="message" required>
        <textarea id="message" name="message" required rows={4} className={inputClass} />
      </Field>

      {status === "error" && (
        <p className="text-sm font-medium text-red-600">
          Something went wrong sending your enquiry. Please try again, or email us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Submit Enquiry"}
      </button>
    </form>
  );
}

const inputClass =
  "block w-full rounded-md border border-ink-3/15 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-steel-light focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      {children}
    </div>
  );
}
