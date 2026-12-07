import { requireProduct, sortedProducts } from "./products.ts";
import type { Product } from "./types.ts";

export interface Collection {
  slug: string;
  name: string;
  title: string;
  description: string;
  lede: string;
  rule: string;
  ids: string[];
}

export const collections: Collection[] = [
  {
    slug: "free-scraping-allowance",
    name: "Best for a free scraping allowance",
    title: "Best for a free scraping allowance | DataHelm",
    description: "Scraping products whose own pages describe a free plan that continues, not only a one-time trial. Alphabetical, not a ranking.",
    lede: "These pages describe a free allowance you can keep, with limits. A trial that ends is in a different collection. 'Best for' means the free plan matches that job. It is not a score.",
    rule: "The vendor's page describes a recurring free plan for fetching pages, running a browser, or building a scrape. One-time trials are excluded.",
    ids: ["apify", "brightdata", "browserless", "diffbot", "firecrawl", "octoparse", "parsehub", "zenrows", "zyte"],
  },
  {
    slug: "scrape-trial-no-card",
    name: "Best for a no-card scraping trial",
    title: "Best for a no-card scraping trial | DataHelm",
    description: "Scraping products whose pages describe trial credits and say a credit card is not required.",
    lede: "A trial is a block of credits or a short window, not a plan you keep. These pages say you can start without a card. Read the row for what happens when the trial ends.",
    rule: "The page describes trial credits or a trial window, and it says no credit card is required.",
    ids: ["crawlbase", "oxylabs", "scraperapi", "scrapingbee"],
  },
  {
    slug: "no-code-scraper",
    name: "Best for a no-code scraper",
    title: "Best for a no-code scraper | DataHelm",
    description: "Scraping apps you drive from a desktop window rather than only from an API request.",
    lede: "These two are apps for building a scrape in a window. The others in the directory are mostly APIs. This is not a claim about which is easier.",
    rule: "The vendor's page describes a desktop or visual app for building a scrape.",
    ids: ["octoparse", "parsehub"],
  },
  {
    slug: "try-a-proxy-first",
    name: "Best for trying a proxy before you pay",
    title: "Best for trying a proxy before you pay | DataHelm",
    description: "Proxy providers whose pages describe a free plan, welcome credits, or a short trial for proxy traffic.",
    lede: "One of these is an ongoing free plan. The others are credits or a short trial, and one trial turns into a paid plan unless you cancel. The list is alphabetical.",
    rule: "The vendor's page describes a way to send proxy traffic before you pay.",
    ids: ["brightdata", "decodo", "oxylabs", "webshare"],
  },
  {
    slug: "run-the-pipeline-yourself",
    name: "Best for running the pipeline yourself",
    title: "Best for running a data pipeline yourself | DataHelm",
    description: "Pipeline tools whose pages describe software you can run on your own computer without a hosted plan.",
    lede: "Hosting it yourself means you do the updates. A hosted plan from the same company can still cost money. The license is named on each row when the page or the repository named it.",
    rule: "The vendor's page or the linked repository says you can run the software yourself at no licence fee for that self-hosted edition.",
    ids: ["airbyte", "dbt", "meltano", "n8n"],
  },
  {
    slug: "free-hosted-automation",
    name: "Best for a free hosted automation",
    title: "Best for a free hosted automation | DataHelm",
    description: "Hosted automation tools with a free plan you can keep, with the limits printed on the pricing page.",
    lede: "These are the hosted free plans, not the self-hosted editions. The limits are small on purpose. Read the row before you build a workflow you cannot pause.",
    rule: "The pricing page describes a hosted free plan that continues, with a printed limit.",
    ids: ["make", "pipedream", "zapier"],
  },
  {
    slug: "load-a-warehouse",
    name: "Best for loading a warehouse",
    title: "Best for loading a warehouse | DataHelm",
    description: "Tools whose pages describe moving data from sources into a destination you already have.",
    lede: "A warehouse loader is not the same job as a Zap that posts one row to a spreadsheet. These three describe connectors and a destination. dbt is not here: it transforms data that is already loaded.",
    rule: "The page describes extracting data from sources and loading it into a destination.",
    ids: ["airbyte", "fivetran", "meltano"],
  },
];

export function collectionProducts(collection: Collection): Product[] {
  return collection.ids.map((id) => requireProduct(id)).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}

const slugs = new Set<string>();
for (const collection of collections) {
  if (slugs.has(collection.slug)) throw new Error(`Duplicate collection ${collection.slug}`);
  slugs.add(collection.slug);
  if (collectionProducts(collection).length < 2) throw new Error(`Collection ${collection.slug} needs at least two products`);
}
void sortedProducts;
