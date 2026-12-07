import type { Category } from "./types.ts";

export const categories: Category[] = [
  {
    slug: "scraping",
    name: "Scraping",
    summary: "APIs and apps that fetch pages or run a scraper for you.",
    icon: "SCR",
  },
  {
    slug: "proxy",
    name: "Proxy",
    summary: "Providers that route your requests through other IP addresses.",
    icon: "PRX",
  },
  {
    slug: "data-pipeline",
    name: "Data pipeline",
    summary: "Tools that move, transform, or automate data between apps.",
    icon: "ETL",
  },
];

export const categoryByName = (name: string) => categories.find((category) => category.name === name);
export const categoryBySlug = (slug: string) => categories.find((category) => category.slug === slug);
