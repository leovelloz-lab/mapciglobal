// Centralized, source-verified company content.
// Every fact here traces back to the archived mapciglobal.com (Wayback Machine captures, 2021-2024).
// Nothing in this file is invented — see AUDIT.md for the source mapping.

export const company = {
  name: "MAPCI Global",
  legalName: "MAPCI Global Private Limited",
  phone: "+91 22 4974 3499",
  phoneHref: "tel:+912249743499",
  email: "support@mapciglobal.com",
  salesOffice: {
    label: "Sales Office",
    lines: ["1504, Wing 5, Lodha Amara,", "Kolshet Road, Thane (W) - 400607,", "Maharashtra, India"],
    mapsUrl: "https://g.page/lodha-amara?share",
  },
  registeredOffice: {
    label: "Registered Office",
    lines: ["87/89, Bank Colony, Kayad Road,", "Ghoogra, Ajmer - 305023,", "Rajasthan, India"],
  },
  exportMarkets: ["USA", "Europe"],
  targetSegments: [
    "Heavy & light duty trucks",
    "Agricultural machines, including tractors",
    "Off-road vehicles",
    "Oil & gas rig equipment",
  ],
} as const;

export const processSteps = [
  {
    title: "Forging",
    description:
      "Raw billets are hot-forged in-house to the required profile, the first step in MAPCI's fully integrated production line.",
  },
  {
    title: "Heat Treatment",
    description:
      "Forged components are heat treated to develop the strength and durability driveline parts demand in service.",
  },
  {
    title: "Machining",
    description:
      "CNC, VMC, and SPM machines finish every part to customer-specific dimensional requirements.",
  },
  {
    title: "Induction Hardening",
    description:
      "Critical wear surfaces are induction hardened for extended service life under continuous load.",
  },
] as const;

export const testingMethods = [
  "Ultrasonic testing",
  "Hardness testing",
  "Magnaflux testing",
  "Dimensional certification prior to dispatch",
] as const;

export const testingEquipment = [
  "Spectrometer",
  "Micro Vicker Hardness tester",
  "Eddy Current testing",
  "CMM (Coordinate Measuring Machine)",
  "Contour Profile testing",
  "Roundness Testers",
  "Online automatic inspection gauges",
] as const;

export const whyChooseUs = [
  {
    title: "100% Employee-Owned",
    description:
      "MAPCI operates as an Employee-Owned Company (EOC), giving every employee a direct stake in the quality and delivery of what leaves the factory floor.",
  },
  {
    title: "20+ Years in Driveline Manufacturing",
    description:
      "Two decades of experience forging and machining axle shafts, yokes, and driveline components for automotive and heavy industry.",
  },
  {
    title: "Tier-I Export Supplier",
    description:
      "A 100% export-oriented Tier-I supplier of forgings and fully machined parts, shipping to OEM and aftermarket buyers across the USA and Europe.",
  },
  {
    title: "Quality Checked at Every Stage",
    description:
      "100% quality inspection at every stage of manufacturing, backed by fully equipped metallurgy and metrology laboratories.",
  },
] as const;
