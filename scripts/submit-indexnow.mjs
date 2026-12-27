#!/usr/bin/env node
/**
 * Submit DataHelm sitemap URLs to IndexNow.
 *
 * This script is documentation plus a runnable helper. Do not run it from CI
 * or from a deploy hook unless you mean to notify IndexNow.
 *
 * After the live site is updated:
 *   node scripts/submit-indexnow.mjs
 *
 * It reads https://data.helmhubtools.com/sitemap-0.xml, then POSTs the URL
 * list to https://api.indexnow.org/indexnow with the key hosted at
 * https://data.helmhubtools.com/124490f06e19182b89a084390bee1214.txt
 */

const host = "data.helmhubtools.com";
const key = "124490f06e19182b89a084390bee1214";
const keyLocation = `https://${host}/${key}.txt`;
const sitemapUrl = `https://${host}/sitemap-0.xml`;
const endpoint = "https://api.indexnow.org/indexnow";

const sitemap = await fetch(sitemapUrl);
if (!sitemap.ok) {
  throw new Error(`Could not read ${sitemapUrl}: ${sitemap.status}`);
}
const xml = await sitemap.text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (urlList.length === 0) throw new Error("The sitemap listed no URLs.");

const response = await fetch(endpoint, {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});

const body = await response.text();
console.log(`IndexNow responded ${response.status} for ${urlList.length} URLs.`);
if (body) console.log(body);
if (!response.ok) process.exitCode = 1;
