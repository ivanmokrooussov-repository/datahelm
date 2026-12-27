import { requireProduct } from "./products.ts";

export interface Comparison {
  slug: string;
  left: string;
  right: string;
  description: string;
  lede: string;
  /** A short reading of the two pages. Omit it and the page uses the lede. */
  verdict?: string;
}

/** Shown on every comparison table. Product rows carry the day that vendor page was read. */
export const comparisonCheckedLabel = "Checked December 2026";

export const comparisons: Comparison[] = [
  {
    slug: "apify-vs-firecrawl",
    left: "apify",
    right: "firecrawl",
    description: "Apify and Firecrawl compared on the free plan, how they charge, and the pages we checked. No winner is picked.",
    lede: "Apify is a platform for running scrapers. Firecrawl is an API that spends credits on searches and page scrapes. The table is only what their pricing pages showed.",
  },
  {
    slug: "apify-vs-scrapingbee",
    left: "apify",
    right: "scrapingbee",
    description: "Apify and ScrapingBee compared from their own pricing pages. Apify has a monthly free plan. ScrapingBee describes a 14-day trial.",
    lede: "One gives a small amount of platform usage every month. The other gives trial credits for 14 days. Neither row is a recommendation.",
  },
  {
    slug: "scrapingbee-vs-zenrows",
    left: "scrapingbee",
    right: "zenrows",
    description: "ScrapingBee and ZenRows compared on credits, the free offer, and the official pages.",
    lede: "Both sell a scraping API that spends credits. ZenRows describes a monthly free plan. ScrapingBee describes a 14-day trial. The table does not pick one.",
  },
  {
    slug: "scraperapi-vs-crawlbase",
    left: "scraperapi",
    right: "crawlbase",
    description: "ScraperAPI and Crawlbase compared from their pricing pages, including the trial wording.",
    lede: "Both start with credits rather than a large monthly free plan. ScraperAPI's own page states two different credit amounts. Crawlbase states a starter amount that can grow if you finish setup.",
    verdict: "For a small project, neither page describes a large renewing free plan. ScraperAPI’s pricing page states a 7-day trial of 5,000 credits and an FAQ figure of 1,000 credits a month, so this table does not treat either as a settled free plan. Crawlbase’s pricing page says every new account starts with 1,000 free credits, no card, and that finishing setup can raise that to 5,000. After that, Crawlbase pay as you go has no monthly fee. ScraperAPI’s first paid plan on the page is Hobby at USD 49 a month. Crawlbase’s first subscription on the page is USD 99 a month, with pay as you go as a separate way to pay. Cheaper depends on the pages you fetch and the credits those pages cost. This is not a ranking.",
  },
  {
    slug: "zyte-vs-diffbot",
    left: "zyte",
    right: "diffbot",
    description: "Zyte and Diffbot compared on free access and how the pricing pages say they charge.",
    lede: "Zyte describes a free Scrapy Cloud tier and a short API credit. Diffbot describes a monthly free credit pool across several APIs. The table is the pages, not a verdict.",
  },
  {
    slug: "brightdata-vs-oxylabs",
    left: "brightdata",
    right: "oxylabs",
    description: "Bright Data and Oxylabs compared on free credits, proxies, and the pages we checked.",
    lede: "Both sell proxies and scraping APIs. Bright Data describes a monthly credit pool that can include proxies after verification. Oxylabs describes paid plans and a trial you request.",
    verdict: "Read Bright Data’s column when you need the 5,000 monthly credits its free-tier page describes, including proxies after a verified business email and a payment method. Read Oxylabs’ column when you want one subscription that covers proxies and scrape APIs, with a Starter price printed on the pricing page. Oxylabs’ free-proxies page describes a trial you request, subject to approval. This is not a ranking.",
  },
  {
    slug: "browserless-vs-firecrawl",
    left: "browserless",
    right: "firecrawl",
    description: "Browserless and Firecrawl compared. One hosts a browser. The other sells scrape and search credits.",
    lede: "These are different jobs that people mix up. Browserless gives you a browser to drive. Firecrawl takes a URL and returns the page. Use the table to see the free plan, then read the product page.",
  },
  {
    slug: "octoparse-vs-parsehub",
    left: "octoparse",
    right: "parsehub",
    description: "Octoparse and ParseHub compared. Both are desktop scraping apps with a free plan described in their own pages.",
    lede: "Both are apps for building a scrape without writing the request yourself. Octoparse's pricing page rendered. ParseHub's pricing page did not, so that column leans on the help center and says so.",
    verdict: "A beginner can start on either free plan described in the sources. Octoparse’s pricing page says Free is USD 0, no credit card, with tasks on your own computer, 10 saved tasks, and 2,000 rows a month from templates, the AI assistant, MCP, and the API. ParseHub’s help article from 18 June 2024 says the free plan includes up to 5 projects, and a pagination article says 200 pages per run. ParseHub’s live pricing page did not render on the check dates, so this page does not pick a paid plan. This is not a ranking.",
  },
  {
    slug: "webshare-vs-decodo",
    left: "webshare",
    right: "decodo",
    description: "Webshare and Decodo compared on the free offer and the residential or datacenter prices their pages showed.",
    lede: "Webshare describes an ongoing free proxy plan. Decodo describes a 3-day residential trial that turns into the plan you picked unless you cancel.",
  },
  {
    slug: "decodo-vs-oxylabs",
    left: "decodo",
    right: "oxylabs",
    description: "Decodo and Oxylabs compared on trials, residential pricing, and the official pages.",
    lede: "Both sell residential proxies. The trial is not the same shape. Read the cancel note on Decodo before you start it.",
  },
  {
    slug: "iproyal-vs-soax",
    left: "iproyal",
    right: "soax",
    description: "IPRoyal and SOAX compared. One sells gigabytes that do not expire. The other says there is no free trial.",
    lede: "IPRoyal's residential page prices traffic by the gigabyte and says it does not expire. SOAX's FAQ says there is no free trial. Sandbox is a zero subscription with no included credits.",
  },
  {
    slug: "airbyte-vs-fivetran",
    left: "airbyte",
    right: "fivetran",
    description: "Airbyte and Fivetran compared on the free offer and how each pricing page says you pay.",
    lede: "Both move data into a destination. Airbyte Core is software you host. Fivetran is a managed service with a free volume cap. The table does not say which pipeline will succeed.",
  },
  {
    slug: "airbyte-vs-meltano",
    left: "airbyte",
    right: "meltano",
    description: "Airbyte and Meltano compared for people who want to run the pipeline on their own server.",
    lede: "Both can run on a server you control. The licenses are not the same. Airbyte names the Elastic License 2.0. Meltano's comparison page names the MIT licence.",
  },
  {
    slug: "make-vs-zapier",
    left: "make",
    right: "zapier",
    description: "Make and Zapier compared on the free hosted plan and what a credit or a task means.",
    lede: "Both are hosted no-code automations. Make's FAQ describes 1,000 credits a month on Free. Zapier's pricing page describes 100 tasks a month and two-step Zaps.",
  },
  {
    slug: "n8n-vs-make",
    left: "n8n",
    right: "make",
    description: "n8n and Make compared. n8n has a self-hosted edition. Make's free offer is a hosted credit plan.",
    lede: "n8n charges by a whole workflow run and also offers a community edition you host. Make charges by credits, usually one per action, on a hosted free plan.",
  },
  {
    slug: "n8n-vs-zapier",
    left: "n8n",
    right: "zapier",
    description: "n8n and Zapier compared on free access, executions, and tasks.",
    lede: "Zapier is hosted and counts tasks. n8n can be hosted by you, and its cloud product counts a full workflow run as one execution. The table is the pricing pages.",
  },
  {
    slug: "pipedream-vs-zapier",
    left: "pipedream",
    right: "zapier",
    description: "Pipedream and Zapier compared. Pipedream's free plan is for development. Zapier's free plan runs small Zaps.",
    lede: "A free Pipedream workspace does not include production. Zapier's free plan does run Zaps, with 100 tasks a month and two steps. Those are different promises.",
  },
  {
    slug: "dbt-vs-airbyte",
    left: "dbt",
    right: "airbyte",
    description: "dbt and Airbyte compared. One transforms data already in a warehouse. The other loads data in.",
    lede: "These tools sit next to each other in a stack and do different jobs. dbt expects the data to be in the warehouse. Airbyte is how many teams put it there. The table is not a suggestion to pick only one.",
  },
  {
    slug: "scraperapi-vs-brightdata",
    left: "scraperapi",
    right: "brightdata",
    description: "ScraperAPI and Bright Data compared on free credits and how each official page says you pay. Checked December 2026.",
    lede: "ScraperAPI sells a scraping API billed in credits. Bright Data sells proxies and several scraping APIs. Its free-tier page describes 5,000 monthly credits that can be spent across those products, with extra checks before proxy use.",
    verdict: "Read Bright Data’s column when you need the monthly credit pool its free-tier page describes: 5,000 credits, renewing on the first of the month, usable on its APIs and, after verification, on proxies. Read ScraperAPI’s column when you want one scraping API sold as monthly credit plans. ScraperAPI’s pricing page states both a 7-day trial of 5,000 credits and an FAQ figure of 1,000 credits, so this table does not treat either as a renewing free plan. Neither column is a ranking.",
  },
  {
    slug: "scraperapi-vs-zenrows",
    left: "scraperapi",
    right: "zenrows",
    description: "ScraperAPI and ZenRows compared on free credits, what a credit buys, and the pricing pages. Checked December 2026.",
    lede: "Both sell a scraping API that spends credits, and both say harder pages cost more than one credit. The free offer is not the same shape.",
    verdict: "ZenRows’ pricing page describes a free plan of 5,000 credits a month, with no card, a monthly refresh, and no rollover. ScraperAPI’s pricing page states a 7-day trial of 5,000 credits and, in the FAQ, 1,000 credits with at most 5 concurrent connections, so this table does not call either ScraperAPI figure a monthly free plan. This is not a ranking.",
  },
];

const seen = new Set<string>();
for (const pair of comparisons) {
  if (seen.has(pair.slug)) throw new Error(`Duplicate comparison ${pair.slug}`);
  seen.add(pair.slug);
  if (pair.left === pair.right) throw new Error(`Comparison ${pair.slug} compares a product with itself`);
  requireProduct(pair.left);
  requireProduct(pair.right);
}
