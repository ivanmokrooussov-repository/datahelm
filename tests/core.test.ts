import assert from "node:assert/strict";
import { test } from "node:test";
import { affiliateLinks } from "../src/config.ts";
import { cleanCsv, csvToJson, jsonToCsv, parseCsv, stringifyCsv } from "../src/lib/csv.ts";
import { formatJson, jsonToXmlText, jsonToYaml, xmlToJsonText, yamlToJson } from "../src/lib/convert.ts";
import { mergeColumns, splitColumn } from "../src/lib/columns.ts";
import { estimateScrape } from "../src/lib/cost.ts";
import { explainCron } from "../src/lib/cron.ts";
import { htmlTablesToCsv } from "../src/lib/html-table.ts";
import { runJmesPath } from "../src/lib/query.ts";
import { testRegex } from "../src/lib/regex.ts";
import { testRobots } from "../src/lib/robots.ts";
import { buildSitemap, extractSitemapUrls } from "../src/lib/sitemap.ts";
import { transformLines } from "../src/lib/text.ts";
import { cleanUrlList } from "../src/lib/urls.ts";
import { relFor, visitLink } from "../src/lib/links.ts";
import { sortedProducts } from "../src/lib/products.ts";
import { tools } from "../src/lib/tools.ts";
import { comparisonCheckedLabel, comparisons } from "../src/lib/comparisons.ts";
import { aboutIdentity, brandAlternateName, brandJsonLd, brandSameAs, siteCounts } from "../src/lib/brand.ts";
import { csvCleanerDemo, csvCleanerDemoJsonLd } from "../src/lib/csv-cleaner-demo.ts";
import { sites } from "../src/config.ts";
import { roundupCheckedLabel, roundups } from "../src/lib/roundups.ts";
import { requireToolPage, toolJsonLd, toolPages } from "../src/lib/tool-answers.ts";
import { collections } from "../src/lib/collections.ts";
import { guides } from "../src/lib/guides.ts";
import { llmsTxt } from "../src/lib/llms.ts";
import { lastmodForPath } from "../src/lib/lastmod.ts";
import { contactEmail, siteUrl } from "../src/config.ts";
import { readFileSync } from "node:fs";
import { examples } from "../src/lib/forms.ts";
import { runTool } from "../src/scripts/run.ts";

/** Official host, a subdomain of that host, or the program short host recorded below. */
function trackingHostBelongsToVendor(productId: string, trackingHref: string, officialHref: string): boolean {
  const trackingHost = new URL(trackingHref).hostname;
  const officialHost = new URL(officialHref).hostname;
  if (trackingHost === officialHost) return true;
  const vendorDomain = officialHost.replace(/^www\./, "");
  if (trackingHost === vendorDomain || trackingHost.endsWith(`.${vendorDomain}`)) return true;
  const shortHosts: Record<string, string> = { firecrawl: "firecrawl.link" };
  return shortHosts[productId] === trackingHost;
}

test("only the approved affiliate links replace official visit urls", () => {
  assert.deepEqual(affiliateLinks, {
    scraperapi: "https://www.scraperapi.com/?fp_ref=ivan-1ab9d0",
    webshare: "https://www.webshare.io/?referral_code=th4e8u14qvpk",
    zyte: "https://refer.zyte.com/-CS/7hDtzH",
    firecrawl: "https://firecrawl.link/ivan-mokrooussov",
  });
  for (const product of sortedProducts) {
    const link = visitLink(product);
    assert.equal(new URL(product.official_url).search, "");
    const tracking = affiliateLinks[product.id];
    if (tracking) {
      assert.equal(link.affiliate, true);
      assert.equal(link.href, tracking);
      assert.equal(new URL(link.href).protocol, "https:");
      assert.equal(trackingHostBelongsToVendor(product.id, link.href, product.official_url), true);
      assert.equal(relFor(link.affiliate), "sponsored noopener");
    } else {
      assert.equal(link.affiliate, false);
      assert.equal(link.href, product.official_url);
      assert.equal(relFor(link.affiliate), "noopener");
    }
  }
});

test("directory, tools, guides, and comparisons load", () => {
  assert.ok(sortedProducts.length >= 20);
  assert.equal(tools.length, 17);
  assert.ok(guides.length >= 12);
  assert.ok(comparisons.length >= 8);
  assert.ok(collections.length >= 5);
  const names = sortedProducts.map((product) => product.name);
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })));
});

test("csv quotes, newlines, and json conversion", () => {
  const csv = 'name,note\nAda,"hello, world"\n"Lin\nbreak","quote ""here"""\n';
  const rows = parseCsv(csv);
  assert.equal(rows[1][1], "hello, world");
  assert.equal(rows[2][0], "Lin\nbreak");
  assert.equal(rows[2][1], 'quote "here"');
  const json = csvToJson(csv) as { name: string; note: string }[];
  assert.equal(json[0].name, "Ada");
  const back = jsonToCsv(JSON.stringify([{ name: "Ada", note: "hello, world" }]));
  assert.equal(parseCsv(back)[1][1], "hello, world");
  const cleaned = cleanCsv(" a , b \n a , b \n c , d \n", { trim: true, dedupe: true });
  assert.equal(cleaned.removed, 1);
  assert.equal(cleaned.rows.length, 2);
  assert.equal(stringifyCsv([["a", "b;c"]], ";"), 'a;"b;c"');
});

test("json formatter, yaml, and xml round-trip the simple cases", () => {
  const pretty = formatJson('{"b":1,"a":[2]}', 2);
  assert.equal(pretty.ok, true);
  assert.match(pretty.text, /\n/);
  const mini = formatJson(pretty.text, null);
  assert.equal(mini.text, '{"b":1,"a":[2]}');
  assert.equal(formatJson("{", 2).ok, false);
  const yaml = jsonToYaml('{"name":"Ada","n":2}');
  assert.equal(yaml.ok, true);
  assert.match(yamlToJson(yaml.text).text, /"name": "Ada"/);
  const xml = jsonToXmlText('{"name":"A & B","ok":true}');
  assert.match(xml.text, /A &amp; B/);
  const back = xmlToJsonText(xml.text);
  assert.equal(back.ok, true);
  assert.match(back.text, /A & B/);
});

test("columns split and merge", () => {
  const split = splitColumn('city\n"Paris, France"\n"Lima, Peru"\n', { column: "city", separator: ", ", headers: true });
  const rows = parseCsv(split);
  assert.deepEqual(rows[0], ["city_1", "city_2"]);
  assert.equal(rows[1][0], "Paris");
  const merged = mergeColumns("a,b\n1,2\n3,4\n", { columns: "1, 2", separator: "-", headers: true, name: "pair" });
  assert.equal(parseCsv(merged)[1][0], "1-2");
});

test("lines, regex captures, and jmespath", () => {
  const lines = transformLines("b\na\na\n\n", { dedupe: true, sort: "asc", textCase: "upper", trim: true, dropEmpty: true });
  assert.equal(lines.text, "A\nB");
  const found = testRegex("(\\w+)@(\\w+)", "", "ada@example and lin@example");
  assert.equal(found.ok, true);
  assert.equal(found.matches.length, 2);
  assert.match(found.csv, /ada,example/);
  const query = runJmesPath('{"people":[{"name":"Ada","age":36},{"name":"Bea","age":20}]}', "people[?age > `30`].name");
  assert.equal(query.ok, true);
  assert.deepEqual(JSON.parse(query.text), ["Ada"]);
});

test("html table extraction ignores scripts", () => {
  const html = "<script>1,2</script><table><tr><th>Name</th><th>City</th></tr><tr><td>Ada &amp; Co</td><td>Paris</td></tr></table>";
  const tables = htmlTablesToCsv(html);
  assert.equal(tables.length, 1);
  assert.equal(tables[0].rows[1][0], "Ada & Co");
  assert.match(tables[0].csv, /Paris/);
});

test("url cleaner strips tracking parameters and rejects junk", () => {
  const result = cleanUrlList("https://Example.com/a/?utm_source=x&id=1#top\nnot a url\nhttps://example.com/a/?id=1\n", {
    stripTracking: true,
    stripAllQuery: false,
    stripHash: true,
    lowercaseHost: true,
    dropTrailingSlash: false,
    dedupe: true,
    sort: false,
    extraParams: [],
  });
  assert.equal(result.urls.length, 1);
  assert.equal(result.urls[0], "https://example.com/a/?id=1");
  assert.equal(result.rejected.length, 1);
  assert.ok(result.removedParams >= 1);
});

test("robots.txt allows and blocks with the longest rule", () => {
  const file = ["User-agent: *", "Disallow: /private", "Allow: /private/public", "", "User-agent: BadBot", "Disallow: /"].join("\n");
  assert.equal(testRobots(file, "https://example.com/about", "Googlebot").allowed, true);
  assert.equal(testRobots(file, "https://example.com/private/secret", "Googlebot").allowed, false);
  assert.equal(testRobots(file, "https://example.com/private/public", "Googlebot").allowed, true);
  const blocked = testRobots(file, "https://example.com/about", "BadBot");
  assert.equal(blocked.allowed, false);
  assert.match(blocked.group, /BadBot/);
  const empty = testRobots("User-agent: *\nDisallow:", "https://example.com/a", "*");
  assert.equal(empty.allowed, true);
});

test("sitemap build and extract", () => {
  const built = buildSitemap("https://example.com/a\nnotaurl\nhttps://example.com/b?x=1\n", "2026-12-07");
  assert.equal(built.urls.length, 2);
  assert.deepEqual(built.skipped, ["notaurl"]);
  assert.match(built.xml, /<lastmod>2026-12-07<\/lastmod>/);
  assert.deepEqual(extractSitemapUrls(built.xml), built.urls);
  const escaped = extractSitemapUrls("<urlset><url><loc>https://example.com/a?q=1&amp;b=2</loc></url></urlset>");
  assert.equal(escaped[0], "https://example.com/a?q=1&b=2");
});

test("cost calculator uses only the typed numbers", () => {
  const estimate = estimateScrape({ pages: 120, requestsPerPage: 1, requestsPerSecond: 2, credits: 120, pricePerCredit: 0.01 });
  assert.equal(estimate.totalRequests, 120);
  assert.equal(estimate.seconds, 60);
  assert.equal(estimate.cost, 1.2);
  assert.equal(estimate.costPerPage, 0.01);
  assert.throws(() => estimateScrape({ pages: 1, requestsPerPage: 1, requestsPerSecond: 0, credits: 1, pricePerCredit: 1 }));
});

test("every tool example returns a real result", () => {
  for (const tool of tools) {
    const output = runTool(tool.slug, examples[tool.slug]);
    assert.equal(output.ok, true, `${tool.slug}: ${output.error}`);
    assert.ok(output.text && output.text.length > 0, tool.slug);
  }
});

test("brand identity distinguishes this site and only reuses the existing X profile", () => {
  const description = brandJsonLd()[0].description as string;
  assert.match(description, /^DataHelm is a free website that runs \d+ data tools/);
  assert.match(description, /datahelm\.dev/);
  assert.match(description, /datahelmtech\.com/);
  assert.match(description, /Helm Hub family/);
  assert.match(description, /data\.helmhubtools\.com/);
  assert.equal(siteUrl, "https://data.helmhubtools.com");
  assert.equal(contactEmail, "hello@helmhubtools.com");
  const counts = siteCounts();
  assert.equal(counts.tools, 17);
  assert.equal(counts.products, sortedProducts.length);
  assert.ok(counts.products >= 20);
  assert.equal(sortedProducts.some((product) => product.id === "netnut"), false);
  for (const product of sortedProducts) {
    assert.equal(product.official_url.includes("netnut"), false);
    assert.equal(product.source_urls.some((url) => url.includes("netnut")), false);
    assert.match(product.date_verified, /^2026-12-/);
  }
  const blocks = brandJsonLd();
  assert.equal(JSON.parse(JSON.stringify(blocks)).length, 2);
  for (const block of blocks) {
    assert.deepEqual(block.alternateName, [...brandAlternateName]);
    assert.deepEqual(block.sameAs, [...brandSameAs]);
    assert.deepEqual(block.sameAs, [sites.x]);
  }
  assert.equal(blocks[0]["@type"], "Organization");
  assert.equal(blocks[1]["@type"], "WebSite");
  assert.match(aboutIdentity, /CSV, JSON, YAML and XML/);
  assert.match(aboutIdentity, /data\.helmhubtools\.com/);
  assert.match(aboutIdentity, /Helm Hub family/);
  assert.match(aboutIdentity, /Ivan publishes it/);
  assert.match(aboutIdentity, /datahelm\.dev/);
  assert.match(aboutIdentity, /datahelm\.com\.au/);
});

test("csv cleaner demo video metadata stays truthful and local", () => {
  const video = readFileSync(new URL("../public/videos/datahelm-csv-cleaner-demo.mp4", import.meta.url));
  const poster = readFileSync(new URL("../public/videos/datahelm-csv-cleaner-demo.jpg", import.meta.url));
  assert.ok(video.length > 100_000);
  assert.ok(poster.length > 10_000);
  assert.equal(csvCleanerDemo.uploadDate, "2026-12-27");
  assert.equal(csvCleanerDemo.videoPath, "/videos/datahelm-csv-cleaner-demo.mp4");
  assert.equal(csvCleanerDemo.posterPath, "/videos/datahelm-csv-cleaner-demo.jpg");
  const block = csvCleanerDemoJsonLd();
  assert.equal(block["@type"], "VideoObject");
  assert.equal(block.name, csvCleanerDemo.heading);
  assert.equal(block.description, csvCleanerDemo.summary);
  assert.equal(block.thumbnailUrl, "https://data.helmhubtools.com/videos/datahelm-csv-cleaner-demo.jpg");
  assert.equal(block.uploadDate, "2026-12-27");
  assert.equal(block.contentUrl, "https://data.helmhubtools.com/videos/datahelm-csv-cleaner-demo.mp4");
  assert.equal(block.embedUrl, "https://data.helmhubtools.com/tools/csv-cleaner/");
  assert.equal(JSON.stringify(block).includes("pages.dev"), false);
});

test("tool answer pages and roundups are quotable and their JSON-LD parses", () => {
  assert.equal(toolPages.length, tools.length);
  for (const tool of tools) {
    const page = requireToolPage(tool.slug);
    assert.match(page.answer, /browser/i);
    assert.match(page.answer, /uploaded/);
    const blocks = toolJsonLd(tool, page);
    const parsed = JSON.parse(JSON.stringify(blocks)) as { "@type": string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[]; description?: string }[];
    assert.equal(parsed[0]["@type"], "WebApplication");
    assert.equal(parsed[0].description, page.answer);
    assert.equal(parsed[1]["@type"], "FAQPage");
    assert.equal(parsed[1].mainEntity?.length, page.faqs.length);
    parsed[1].mainEntity?.forEach((entity, index) => {
      assert.equal(entity.name, page.faqs[index].question);
      assert.equal(entity.acceptedAnswer.text, page.faqs[index].answer);
    });
  }
  assert.equal(roundupCheckedLabel, "Checked December 2026");
  assert.equal(comparisonCheckedLabel, roundupCheckedLabel);
  assert.ok(roundups.length >= 2);
  for (const roundup of roundups) {
    assert.ok(roundup.verdict.length > 40);
    assert.equal(roundup.checkedLabel, "Checked December 2026");
    assert.ok(roundup.rows.some((row) => row.href.startsWith("/tools/")));
  }
  const slugs = comparisons.map((pair) => pair.slug);
  assert.ok(slugs.includes("scraperapi-vs-brightdata"));
  assert.ok(slugs.includes("scraperapi-vs-zenrows"));
  const fresh = comparisons.find((pair) => pair.slug === "scraperapi-vs-brightdata");
  assert.match(fresh?.verdict ?? "", /5,000/);
  assert.match(fresh?.verdict ?? "", /not a ranking|does not treat/);
});

test("growth files, llms.txt, and lastmod stay on the canonical domain", () => {
  const key = readFileSync(new URL("../public/124490f06e19182b89a084390bee1214.txt", import.meta.url), "utf8").trim();
  assert.equal(key, "124490f06e19182b89a084390bee1214");
  const llms = llmsTxt();
  assert.match(llms, /https:\/\/data\.helmhubtools\.com\//);
  assert.match(llms, /Ivan publishes it/);
  assert.equal(llms.includes("pages.dev"), false);
  assert.equal(lastmodForPath("/services/parsehub/"), "2026-12-27");
  assert.equal(lastmodForPath("/alternatives/parsehub/"), "2026-12-27");
  assert.equal(lastmodForPath("/services/dbt/"), "2026-12-27");
  assert.equal(lastmodForPath("/alternatives/dbt/"), "2026-12-27");
  assert.equal(lastmodForPath("/services/firecrawl/"), "2026-12-27");
  assert.equal(sortedProducts.find((product) => product.id === "parsehub")?.date_verified, "2026-12-07");
  assert.equal(sortedProducts.find((product) => product.id === "dbt")?.date_verified, "2026-12-07");
  const csvGuide = guides.find((guide) => guide.slug === "clean-a-messy-csv");
  assert.equal(JSON.stringify(csvGuide).includes("Leave “first row is headers”"), false);
  assert.match(JSON.stringify(csvGuide), /no “first row is headers” control/);
  const nameGuide = guides.find((guide) => guide.slug === "split-a-full-name-column");
  assert.match(JSON.stringify(nameGuide), /always splits on every space/);
  assert.equal(JSON.stringify(nameGuide).includes("Split once"), false);
  assert.ok(guides.some((guide) => guide.slug === "open-source-data-pipelines"));
  assert.ok(guides.some((guide) => guide.slug === "split-a-full-name-column"));
});

test("cron explains a monday morning run in UTC", () => {
  const explained = explainCron("0 9 * * 1", new Date("2026-12-07T08:00:00Z"), 2);
  assert.match(explained.summary, /Monday/);
  assert.equal(explained.next[0], "2026-12-07T09:00:00Z");
  assert.equal(explained.next[1], "2026-12-14T09:00:00Z");
  const every = explainCron("*/15 * * * *", new Date("2026-12-07T08:00:00Z"), 1);
  assert.equal(every.next[0], "2026-12-07T08:15:00Z");
  assert.throws(() => explainCron("nope"));
  assert.throws(() => explainCron("0 0 L * *"));
});
