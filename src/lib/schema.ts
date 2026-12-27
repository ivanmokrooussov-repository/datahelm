import { siteName, siteUrl, sites } from "../config.ts";

export interface Crumb {
  name: string;
  path: string;
}

export function absUrl(path: string): string {
  return new URL(path, siteUrl).href;
}

export function breadcrumbJsonLd(crumbs: Crumb[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absUrl(crumb.path),
    })),
  };
}

export function articleJsonLd(input: {
  headline: string;
  description: string;
  path: string;
  dateModified: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    dateModified: input.dateModified,
    mainEntityOfPage: absUrl(input.path),
    author: { "@type": "Person", name: "Ivan" },
    publisher: { "@type": "Organization", name: siteName, url: `${siteUrl}/` },
  };
}

export function softwareJsonLd(input: {
  name: string;
  description: string;
  path: string;
  officialUrl: string;
  dateModified: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: input.name,
    description: input.description,
    url: absUrl(input.path),
    sameAs: input.officialUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    dateModified: input.dateModified,
  };
}

export function itemListJsonLd(input: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: input.name,
    description: input.description,
    url: absUrl(input.path),
    numberOfItems: input.items.length,
    itemListElement: input.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function collectionPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: absUrl(input.path),
    isPartOf: { "@type": "WebSite", name: siteName, url: `${siteUrl}/` },
    publisher: { "@type": "Organization", name: siteName, url: `${siteUrl}/`, parentOrganization: { "@type": "Organization", name: "HelmHub", url: sites.helmHub } },
  };
}
