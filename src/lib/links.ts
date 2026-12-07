import { affiliateLinks } from "../config.ts";
import type { Product } from "./types.ts";

export function visitLink(product: Product): { href: string; affiliate: boolean } {
  const tracking = affiliateLinks[product.id]?.trim();
  if (tracking) return { href: tracking, affiliate: true };
  return { href: product.official_url, affiliate: false };
}

export const relFor = (affiliate: boolean) => (affiliate ? "sponsored noopener" : "noopener");

export const anyAffiliate = (list: Product[]) => list.some((product) => Boolean(affiliateLinks[product.id]?.trim()));
