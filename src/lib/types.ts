export type FreeTier = "yes" | "trial_only" | "no" | "unknown";
export type OpenSource = "yes" | "not_stated";

export interface StartingPrice {
  /** Plain words, with no dollar sign. Example: "USD 19 a month". */
  summary: string;
  /** What that price buys, and any limit printed on the same page. */
  detail: string;
  source_url: string;
}

export interface Product {
  id: string;
  name: string;
  /** First entry is the primary category. A product can appear in more than one. */
  categories: string[];
  official_url: string;
  description: string;
  free_tier: FreeTier;
  /** What the vendor's own page said the free plan, trial, or software covers. */
  free_note: string;
  /** How they charge, in words. A number belongs in starting_price, not here. */
  pricing_model: string;
  open_source: OpenSource;
  repo_url: string;
  date_verified: string;
  source_urls: string[];
  /** Shown only when a pricing page stated a starting price on date_verified. */
  starting_price?: StartingPrice;
}

export interface Category {
  slug: string;
  name: string;
  summary: string;
  icon: string;
}
