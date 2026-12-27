import { siteName, siteUrl } from "../config.ts";
import { brandSentence } from "./brand.ts";
import { categories } from "./categories.ts";
import { collections } from "./collections.ts";
import { comparisons } from "./comparisons.ts";
import { guides } from "./guides.ts";
import { sortedProducts } from "./products.ts";
import { roundups } from "./roundups.ts";
import { tools } from "./tools.ts";

export function llmsTxt(): string {
  const lines = [
    `# ${siteName}`,
    "",
    `> ${brandSentence()} Ivan publishes it. Tools run in the browser. Directory facts are copied from vendor pages and dated.`,
    "",
    `Canonical site: ${siteUrl}/`,
    "",
    "## Start here",
    "",
    `- [Home](${siteUrl}/): what DataHelm is and the main tools`,
    `- [About](${siteUrl}/about/): who publishes the site`,
    `- [Methodology](${siteUrl}/methodology/): how facts are gathered and checked`,
    `- [Tools](${siteUrl}/tools/): ${tools.length} browser tools`,
    `- [Directory](${siteUrl}/directory/): ${sortedProducts.length} scraping, proxy, and pipeline products`,
    `- [Guides](${siteUrl}/guides/): plain-language notes`,
    `- [Compare](${siteUrl}/compare/): side-by-side vendor pages`,
    "",
    "## Tools people ask for",
    "",
    ...tools.map((tool) => `- [${tool.name}](${siteUrl}/tools/${tool.slug}/): ${tool.summary}`),
    "",
    "## Guides",
    "",
    ...guides.map((guide) => `- [${guide.h1}](${siteUrl}/guides/${guide.slug}/): ${guide.description}`),
    "",
    "## Categories",
    "",
    ...categories.map((category) => `- [${category.name}](${siteUrl}/categories/${category.slug}/): ${category.summary}`),
    "",
    "## Collections",
    "",
    ...collections.map((collection) => `- [${collection.name}](${siteUrl}/collections/${collection.slug}/): ${collection.rule}`),
    "",
    "## Comparisons named in common questions",
    "",
    ...comparisons
      .filter((pair) => ["scraperapi-vs-crawlbase", "brightdata-vs-oxylabs", "octoparse-vs-parsehub", "scraperapi-vs-brightdata", "scraperapi-vs-zenrows"].includes(pair.slug))
      .map((pair) => `- [${pair.slug.replace(/-/g, " ")}](${siteUrl}/compare/${pair.slug}/): ${pair.description}`),
    "",
    "## Roundups",
    "",
    ...roundups.map((roundup) => `- [${roundup.h1}](${siteUrl}/roundups/${roundup.slug}/): ${roundup.description}`),
    "",
    "## Optional",
    "",
    `- [Sitemap](${siteUrl}/sitemap-index.xml)`,
    `- [Affiliate disclosure](${siteUrl}/affiliate-disclosure/)`,
    `- [Privacy](${siteUrl}/privacy/)`,
    "",
  ];
  return lines.join("\n");
}
