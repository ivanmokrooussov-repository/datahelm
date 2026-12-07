import { decodeXml, escapeXml } from "./xml.ts";

export interface SitemapBuild {
  xml: string;
  urls: string[];
  skipped: string[];
}

export function buildSitemap(input: string, lastmod = ""): SitemapBuild {
  const date = lastmod.trim();
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("Last modified must be empty or a date like 2026-12-07.");
  }
  const urls: string[] = [];
  const skipped: string[] = [];
  for (const line of input.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const url = new URL(trimmed);
      if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("scheme");
      urls.push(url.href);
    } catch {
      skipped.push(trimmed);
    }
  }
  const body = urls
    .map((loc) => {
      const dateLine = date ? `\n    <lastmod>${date}</lastmod>` : "";
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>${dateLine}\n  </url>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return { xml, urls, skipped };
}

export function extractSitemapUrls(xml: string): string[] {
  const urls: string[] = [];
  const pattern = /<loc\b[^>]*>([\s\S]*?)<\/loc>/gi;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(xml))) {
    const value = decodeXml(match[1].trim());
    if (value) urls.push(value);
  }
  return urls;
}
