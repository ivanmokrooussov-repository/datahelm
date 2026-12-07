import { products } from "../data/products.ts";
import { categories } from "./categories.ts";
import type { Product } from "./types.ts";

const names = new Set(categories.map((category) => category.name));
const ids = new Set<string>();

for (const product of products) {
  if (ids.has(product.id)) throw new Error(`Duplicate product id ${product.id}`);
  ids.add(product.id);
  if (!/^[a-z0-9-]+$/.test(product.id)) throw new Error(`Bad id ${product.id}`);
  if (product.categories.length === 0) throw new Error(`${product.id} has no category`);
  for (const category of product.categories) {
    if (!names.has(category)) throw new Error(`${product.id} uses an unknown category ${category}`);
  }
  const official = new URL(product.official_url);
  if (official.search || official.hash) throw new Error(`${product.id} official URL has a query or hash`);
  if (!product.date_verified || !product.source_urls.length) throw new Error(`${product.id} is missing a check date or a source`);
  if (product.free_note.includes("$") || product.pricing_model.includes("$") || product.starting_price?.summary.includes("$")) {
    throw new Error(`${product.id} uses a dollar sign. Write USD instead.`);
  }
}

export const sortedProducts: Product[] = [...products].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

export const productById = new Map(sortedProducts.map((product) => [product.id, product]));

export function requireProduct(id: string): Product {
  const product = productById.get(id);
  if (!product) throw new Error(`Unknown product ${id}`);
  return product;
}

export function productsInCategory(name: string): Product[] {
  return sortedProducts.filter((product) => product.categories.includes(name));
}

export function primaryCategory(product: Product): string {
  return product.categories[0];
}
