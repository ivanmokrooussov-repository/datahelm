import { collections } from "./collections.ts";
import { comparisons } from "./comparisons.ts";
import { guides } from "./guides.ts";
import { sortedProducts } from "./products.ts";
import { roundups } from "./roundups.ts";
import { tools } from "./tools.ts";

/** Day this edition of the site copy and tools was revised. */
export const siteRevised = "2026-12-27";

const productDates = new Map(sortedProducts.map((product) => [product.id, product.date_verified]));

function latest(dates: string[]): string {
  return [...dates].sort().at(-1) ?? siteRevised;
}

export function lastmodForPath(pathname: string): string {
  const path = pathname.endsWith("/") || pathname.endsWith(".xml") ? pathname : `${pathname}/`;
  const productMatch = /^\/(?:services|alternatives)\/([^/]+)\/$/.exec(path);
  if (productMatch) return latest([productDates.get(productMatch[1]) ?? siteRevised, siteRevised]);

  const compareMatch = /^\/compare\/([^/]+)\/$/.exec(path);
  if (compareMatch) {
    const pair = comparisons.find((item) => item.slug === compareMatch[1]);
    if (!pair) return siteRevised;
    return latest([productDates.get(pair.left) ?? siteRevised, productDates.get(pair.right) ?? siteRevised, siteRevised]);
  }

  const collectionMatch = /^\/collections\/([^/]+)\/$/.exec(path);
  if (collectionMatch) {
    const collection = collections.find((item) => item.slug === collectionMatch[1]);
    if (!collection) return siteRevised;
    return latest(collection.ids.map((id) => productDates.get(id) ?? siteRevised));
  }

  if (path.startsWith("/guides/") && path !== "/guides/") return siteRevised;
  if (path.startsWith("/tools/") && path !== "/tools/") return siteRevised;
  if (path.startsWith("/roundups/")) return "2026-12-19";
  if (path === "/" || path === "/about/" || path === "/methodology/" || path === "/directory/" || path === "/tools/" || path === "/guides/" || path === "/compare/" || path === "/collections/" || path === "/categories/" || path.startsWith("/categories/")) {
    return siteRevised;
  }
  void guides;
  void roundups;
  void tools;
  return siteRevised;
}
