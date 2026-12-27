/**
 * Site settings the owner edits. Product facts live in src/data/products.ts, not here.
 *
 * Affiliate links: once a program approves you, add your tracking URL under
 * affiliateLinks, keyed by the product id. Products without a line keep linking
 * to their official site. Do not put tracking URLs in the data file.
 */
export const siteName = "DataHelm";
export const tagline = "Free browser tools for data, plus plain-language guides to scraping and pipelines";

/** Keep this in sync with `site` in astro.config.mjs. No trailing slash. */
export const siteUrl = "https://data.helmhubtools.com";

/** Share image. The layout is the only place that prints this path. */
export const ogImagePath = "/og-datahelm-asteroids-v1.png";
export const ogImageAlt = "DataHelm. An asteroid belt in dark space with pink and blue stars, beside the word DataHelm.";

export const contactUrl = "https://mokrooussov.gumroad.com";
export const contactEmail = "hello@helmhubtools.com";

/** Sibling sites. These are not affiliate links. */
export const sites = {
  helmHub: "https://helmhubtools.com",
  statusHelm: "https://status.helmhubtools.com",
  utilityHelm: "https://utility.helmhubtools.com",
  recordHelm: "https://record.helmhubtools.com",
  indexHelm: "https://index.helmhubtools.com",
  privateAsync: "https://async.helmhubtools.com",
  aiModelReviewHub: "https://ai.helmhubtools.com",
  x: "https://x.com/Mokroousso49370",
} as const;

/**
 * Tracking URLs, keyed by the product id. A product with no line keeps the
 * vendor's own address, with no tracking parameters added by this site.
 * Do not put a tracking URL in the data file, and do not add query parameters
 * beyond what the program gave you.
 */
export const affiliateLinks: Record<string, string> = {
  scraperapi: "https://www.scraperapi.com/?fp_ref=ivan-1ab9d0",
  webshare: "https://www.webshare.io/?referral_code=th4e8u14qvpk",
  zyte: "https://refer.zyte.com/-CS/7hDtzH",
  firecrawl: "https://firecrawl.link/ivan-mokrooussov",
};

export const affiliateDisclosure =
  "Some links may be affiliate links. If you buy through one, DataHelm may earn a commission at no extra cost to you. It never changes the alphabetical order or the facts on the page.";
