/**
 * Single source of truth for brand, company and contact details.
 * Legal pages, the footer and metadata all read from here so the
 * identity stays consistent across the site.
 */
export const site = {
  name: "Sideplate",
  domain: "sideplate.online",
  url: "https://www.sideplate.online",
  tagline: "Your website on every table",
  description:
    "Sideplate turns every restaurant table into a digital waiter: QR ordering, one bill per table, a kitchen display and one calm dashboard for the whole service.",
  company: "Sideplate", // "Ivents",
  companyLine: "Sideplate", // "Sideplate is a product of Ivents.",
  email: "hello@sideplate.online",
  location: "Lagos, Nigeria",
  /** Official company registration number. Shown on /verify once filled in. */
  registrationNumber: "",
  lastUpdated: "27 December 2026",
} as const;
