// Product catalog sourced from the 7 individually-labeled product photographs
// recovered from the archived mapciglobal.com (/assets/images/new/pic-*.png).
// No specifications, dimensions, or load ratings are invented — exact specs are
// confirmed per customer drawing, matching the source site's own positioning.

export type Product = {
  slug: string;
  name: string;
  category: "Axle Shafts" | "Yokes";
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
};

export const products: Product[] = [
  {
    slug: "straight-axle-shafts",
    name: "Straight Axle Shafts",
    category: "Axle Shafts",
    image: "/images/product-straight-axle-shafts.jpg",
    imageAlt: "Forged and machined straight axle shaft with splined ends, MAPCI Global",
    summary: "Forged, fully machined straight-shaft axles finished to your drawing.",
    description:
      "MAPCI's straight axle shafts are forged in-house and fully machined to a splined finish at both ends, ready to integrate directly into your driveline assembly.",
  },
  {
    slug: "assembled-axle-shafts",
    name: "Assembled Axle Shafts",
    category: "Axle Shafts",
    image: "/images/product-assembled-axle-shafts.jpg",
    imageAlt: "Assembled axle shaft with hub flange, MAPCI Global",
    summary: "Shaft-and-hub assemblies delivered ready for installation.",
    description:
      "A splined shaft fully assembled with its hub flange, machined and tested as one unit so it installs directly into the axle housing without additional fitting work.",
  },
  {
    slug: "light-duty-axle-shafts",
    name: "Light Duty Axle Shafts",
    category: "Axle Shafts",
    image: "/images/product-light-duty-axle-shafts.jpg",
    imageAlt: "Light duty axle shaft with flange end, MAPCI Global",
    summary: "Flanged axle shafts sized for light-duty vehicle platforms.",
    description:
      "Built for light-duty trucks and off-road vehicle platforms, forged and machined with a flanged output end and splined input, hardened at the wear points that see the most load.",
  },
  {
    slug: "medium-duty-axle-shafts",
    name: "Medium Duty Axle Shafts",
    category: "Axle Shafts",
    image: "/images/product-medium-duty-axle-shafts.jpg",
    imageAlt: "Medium duty axle shaft with flange hub, MAPCI Global",
    summary: "Mid-weight-class axle shafts for demanding duty cycles.",
    description:
      "Sized for medium-duty truck and heavy off-road applications, with a fully machined flange hub and threaded input end engineered for repeated high-torque duty cycles.",
  },
  {
    slug: "tandem-axle-shafts",
    name: "Tandem Axle Shafts",
    category: "Axle Shafts",
    image: "/images/product-tandem-axle-shafts.jpg",
    imageAlt: "Tandem axle shaft with bolt-pattern flange, MAPCI Global",
    summary: "Long-length shafts engineered for tandem-axle truck configurations.",
    description:
      "Purpose-built for tandem-axle heavy truck configurations, with a bolt-pattern flange end and splined input, forged and machined to hold tolerance across the full shaft length.",
  },
  {
    slug: "slip-yokes",
    name: "Slip Yokes",
    category: "Yokes",
    image: "/images/product-slip-yokes.jpg",
    imageAlt: "Slip yoke with splined slip shaft, MAPCI Global",
    summary: "Forged slip yokes that keep driveline length compensation smooth.",
    description:
      "Forged and machined slip yokes pairing a splined slip shaft with a precision-machined U-joint yoke, allowing the driveline to compensate for length changes without binding.",
  },
  {
    slug: "truck-flange-yokes",
    name: "Truck Flange Yokes",
    category: "Yokes",
    image: "/images/product-truck-flange-yokes.jpg",
    imageAlt: "Truck flange yoke, forged and machined, MAPCI Global",
    summary: "Heavy-truck flange yokes forged for demanding driveline duty.",
    description:
      "A forged flange yoke machined for heavy-truck driveline applications, built to transmit high torque loads reliably at the U-joint connection.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const productCategories = ["Axle Shafts", "Yokes"] as const;
