import { company } from "./content";
import { siteUrl } from "./seo";
import type { Product } from "./products";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    telephone: company.phone,
    email: company.email,
    address: [
      {
        "@type": "PostalAddress",
        name: company.salesOffice.label,
        streetAddress: company.salesOffice.lines.join(" "),
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        name: company.registeredOffice.label,
        streetAddress: company.registeredOffice.lines.join(" "),
        addressCountry: "IN",
      },
    ],
  };
}

export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: `${siteUrl}${product.image}`,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: company.name,
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
