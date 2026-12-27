import { siteName, siteUrl, sites } from "../config.ts";
import { categories } from "./categories.ts";
import { guides } from "./guides.ts";
import { sortedProducts } from "./products.ts";
import { tools } from "./tools.ts";

/**
 * Identity copy for the homepage, the About page, and Organization/WebSite JSON-LD.
 * sameAs lists only the X profile already linked from this repo. No directory
 * listing for DataHelm was found in the repo or on the live site, so none is added.
 */
export const brandSameAs = [sites.x] as const;

export const brandAlternateName = ["data.helmhubtools.com", "DataHelm free data tools"] as const;

export function siteCounts() {
  return {
    tools: tools.length,
    guides: guides.length,
    products: sortedProducts.length,
    categories: categories.length,
  };
}

export function brandSentence(counts = siteCounts()): string {
  return `DataHelm is a free website that runs ${counts.tools} data tools in your browser and lists ${counts.products} scraping, proxy, and pipeline products, with ${counts.guides} short guides.`;
}

/** Names only the other DataHelm sites whose homepages were opened on 19 December 2026. */
export const brandLookalikes =
  "It is not the Laravel crawling package whose homepage at datahelm.dev is titled DataHelm Crawler, and it is not Datahelm Technologies, the IT consultancy whose homepage at datahelmtech.com describes cloud and data consulting in Lakewood, Colorado. Other organizations also use the DataHelm name.";

export const brandDistinction = `This site is data.helmhubtools.com, and it is part of the Helm Hub family. ${brandLookalikes}`;

/** About-page identity. Facts about this site are already stated elsewhere on DataHelm. */
export const aboutIdentity =
  "This DataHelm is the free browser-based CSV, JSON, YAML and XML tools site at data.helmhubtools.com. Ivan publishes it, and it is part of the Helm Hub family. It is not affiliated with other projects that use the same name, such as the Laravel crawler package at datahelm.dev or the company at datahelm.com.au.";

export function brandDescription(counts = siteCounts()): string {
  return `${brandSentence(counts)} ${brandDistinction}`;
}

export function brandJsonLd(description = brandDescription()): Record<string, unknown>[] {
  const url = `${siteUrl}/`;
  const identity = {
    name: siteName,
    alternateName: [...brandAlternateName],
    url,
    description,
    sameAs: [...brandSameAs],
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      ...identity,
      parentOrganization: { "@type": "Organization", name: "HelmHub", url: sites.helmHub },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      ...identity,
      publisher: { "@type": "Organization", name: siteName, url },
    },
  ];
}
