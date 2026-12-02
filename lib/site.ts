// Public address of the deployed site, used for canonical links, the sitemap and share previews.
// Set NEXT_PUBLIC_SITE_URL (e.g. https://gunmilan.in) in your hosting settings before deploying.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001").replace(/\/$/, "");
export const SITE_NAME = "Vedic Vaani";
export const SITE_TITLE = "Vedic Vaani: Free Gun Milan & Kundli Matching Online";
export const SITE_DESCRIPTION =
  "Free Gun Milan online. Match two kundlis by name and date of birth, get the 36-point Ashtakoot score, dosha checks and a report in English and Hindi.";
