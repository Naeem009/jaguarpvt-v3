// ============================================================
// SINGLE SOURCE OF TRUTH FOR SITE COPY
// Every fact here is sourced from Jaguar's own material.
// Anything not confirmed is marked [PLACEHOLDER] — replace or
// remove before launch rather than leaving it implied as fact.
// ============================================================

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Our Impact", href: "/impact" },
  { label: "Facility", href: "/facility" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 1984, label: "Established", format: "year" as const },
  { value: 3, label: "Generations", format: "plain" as const },
  { value: 1000, label: "Employees", format: "plus" as const },
  { value: 20000, label: "Garments / Day", format: "plus" as const },
  { value: 30, label: "Countries", format: "plus" as const },
];

// The 8-stage manufacturing sequence used by the scroll-driven hero
// AND by the Vertical Integration + Facility sections, so the story
// stays consistent everywhere it's told.
export const journeyStages = [
  {
    index: "01",
    key: "fibre",
    title: "Fibre",
    label: "FROM FABRIC TO FASHION.",
    sub: "Designed for what's next.",
    copy: "Everything begins with the fibre.",
    asset: "[PLACEHOLDER: macro photography of raw cotton fibre]",
  },
  {
    index: "01",
    key: "yarn",
    title: "Yarn",
    label: "01 / YARN",
    copy: "Everything begins with the fibre.",
    asset: "[PLACEHOLDER: macro photography / footage of yarn spinning]",
  },
  {
    index: "02",
    key: "knitting",
    title: "Knitting",
    label: "02 / KNITTING",
    copy: "Precision begins at the fabric.",
    asset: "[PLACEHOLDER: circular knitting machine photography/footage]",
  },
  {
    index: "03",
    key: "dyeing",
    title: "Dyeing",
    label: "03 / DYEING",
    copy: "Colour. Character. Consistency.",
    asset: "[PLACEHOLDER: dyeing/finishing photography — fabric, water, steam]",
  },
  {
    index: "04",
    key: "cutting",
    title: "Cutting",
    label: "04 / CUTTING",
    copy: "Precision in every piece.",
    asset: "[PLACEHOLDER: cutting hall photography — panels separating]",
  },
  {
    index: "05",
    key: "sewing",
    title: "Sewing",
    label: "05 / SEWING",
    copy: "Craftsmanship at scale.",
    asset: "[PLACEHOLDER: sewing line photography — stitching detail]",
  },
  {
    index: "06",
    key: "finishing",
    title: "Finishing",
    label: "06 / FINISHING",
    copy: "Every detail matters.",
    asset: "[PLACEHOLDER: embroidery, printing, labels, QC photography]",
  },
  {
    index: "07",
    key: "final",
    title: "Final Garment",
    label: "JAGUAR",
    sub: "APPAREL · INNOVATION · BEYOND — SINCE 1984",
    copy: "",
    asset: "[PLACEHOLDER: hero product photography of finished garment]",
  },
];

export const verticalIntegration = [
  { key: "yarn", title: "Yarn", copy: "Sourced and prepared to precise specification before a single loop is knit." },
  { key: "knitting", title: "Knitting", copy: "Circular-knit fabric production on advanced knitting machinery." },
  { key: "dyeing", title: "Dyeing", copy: "Environment-conscious dyeing with strict quality and colour consistency." },
  { key: "cutting", title: "Cutting", copy: "Pattern pieces cut with precision from finished fabric." },
  { key: "sewing", title: "Sewing", copy: "Panels assembled by a skilled workforce, at scale." },
  { key: "printing", title: "Printing", copy: "Modern printing techniques for graphic and brand detail." },
  { key: "embroidery", title: "Embroidery", copy: "Fine embroidery work for logo and label detail." },
  { key: "finishing", title: "Finishing", copy: "Final inspection, pressing and packing before dispatch." },
  { key: "quality", title: "Quality", copy: "Quality assurance at every stage, not just the last one." },
];

export const productCategories = [
  { key: "casual", title: "Casual Wear" },
  { key: "streetwear", title: "Streetwear" },
  { key: "activewear", title: "Activewear" },
  { key: "denim", title: "Denim" },
  { key: "kidswear", title: "Kidswear" },
  { key: "boutique", title: "Boutique" },
];

export const productTypes = [
  "T-Shirts", "Polos", "Hoodies", "Sweatshirts", "Joggers",
  "Shorts", "Dresses", "Tank Tops", "Babywear", "Custom Developments",
];

export const impactPillars = [
  {
    key: "environment",
    title: "Environment",
    copy: "Focused on reducing our environmental footprint through sustainable practices and responsible sourcing.",
  },
  {
    key: "people",
    title: "People & Communities",
    copy: "Valuing our people and supporting the communities in which we operate.",
  },
  {
    key: "governance",
    title: "Governance & Certifications",
    copy: "Maintaining the standards of governance and compliance our partners expect.",
  },
];

// Only list certifications actually held for the relevant facility/product —
// confirm current, active status before publishing. Items marked
// [confirm] appear in Jaguar's own company-profile material but should be
// verified per facility/product before being shown as a blanket claim.
export const certifications = [
  { name: "OEKO-TEX Standard 100", status: "confirm" as const },
  { name: "BSCI", status: "confirm" as const },
  { name: "Sedex", status: "confirm" as const },
  { name: "WRAP", status: "confirm" as const },
  { name: "ISO 9001:2015", status: "confirm" as const },
  { name: "GRS / RCS", status: "confirm" as const },
];

// Business relationships / historical experience — per Jaguar's guidance,
// not to be presented as confirmed *current* customers unless verified.
export const partners = [
  "Inditex", "Pull&Bear", "Zara", "Stradivarius", "Mango",
  "PrettyLittleThing", "Boohoo", "ASOS", "Dunnes Stores", "George",
];

export const globalMarkets = [
  { region: "Europe", note: "UK, Germany, Netherlands, France, Spain, Italy, and more" },
  { region: "United States", note: "DTC fashion, streetwear, promotional apparel, private label" },
  { region: "Canada", note: "Apparel, lifestyle, streetwear brands, retailers" },
  { region: "Japan", note: "Approached with attention to quality expectations and long-term relationships" },
];

export const contact = {
  company: "Jaguar (Pvt) Ltd",
  addressLine: "P-79 Sheikhupura Road, Ashrafabad, Faisalabad, Pakistan",
  email: "info@jaguarpvt.com",
  web: "jaguarpvt.com",
};

export const footerColumns = [
  {
    title: "Company",
    links: ["About Us", "Our Strategy", "Mission & Policy", "Careers"],
  },
  {
    title: "Products",
    links: ["Casual Wear", "Streetwear", "Activewear", "Denim", "Kidswear", "Boutique"],
  },
  {
    title: "Impact",
    links: ["Environment", "People & Communities", "Governance & Certifications"],
  },
  {
    title: "Support",
    links: ["FAQ", "Terms & Conditions", "Privacy Policy"],
  },
];
