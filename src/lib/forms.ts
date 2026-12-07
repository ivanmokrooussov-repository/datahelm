import { tools } from "./tools.ts";

export interface Field {
  name: string;
  label: string;
  type: "textarea" | "text" | "number" | "select" | "checkbox";
  options?: { value: string; label: string }[];
  placeholder?: string;
  hint?: string;
}

export const formFields: Record<string, Field[]> = {
  "csv-to-json": [
    { name: "input", label: "CSV", type: "textarea", placeholder: "name,city\nAda,Paris" },
    { name: "delimiter", label: "Delimiter", type: "text", placeholder: "," },
    { name: "headers", label: "First row is the field names", type: "checkbox" },
  ],
  "json-to-csv": [
    { name: "input", label: "JSON", type: "textarea", placeholder: '[{"name":"Ada","city":"Paris"}]' },
    { name: "delimiter", label: "Delimiter", type: "text", placeholder: "," },
  ],
  "json-formatter": [
    { name: "input", label: "JSON", type: "textarea" },
    { name: "mode", label: "Output", type: "select", options: [{ value: "pretty", label: "Pretty, with indents" }, { value: "mini", label: "One line" }] },
  ],
  "json-yaml": [
    { name: "direction", label: "Direction", type: "select", options: [{ value: "json-yaml", label: "JSON to YAML" }, { value: "yaml-json", label: "YAML to JSON" }] },
    { name: "input", label: "Text", type: "textarea" },
  ],
  "json-xml": [
    { name: "direction", label: "Direction", type: "select", options: [{ value: "json-xml", label: "JSON to XML" }, { value: "xml-json", label: "XML to JSON" }] },
    { name: "input", label: "Text", type: "textarea" },
  ],
  "csv-cleaner": [
    { name: "input", label: "CSV", type: "textarea" },
    { name: "delimiter", label: "Delimiter in the paste", type: "text", placeholder: "," },
    { name: "outputDelimiter", label: "Delimiter to write", type: "text", placeholder: "," },
    { name: "trim", label: "Trim spaces around each cell", type: "checkbox" },
    { name: "dedupe", label: "Remove duplicate rows", type: "checkbox" },
  ],
  columns: [
    { name: "input", label: "CSV", type: "textarea" },
    { name: "mode", label: "Job", type: "select", options: [{ value: "split", label: "Split one column" }, { value: "merge", label: "Merge columns" }] },
    { name: "delimiter", label: "CSV delimiter", type: "text", placeholder: "," },
    { name: "column", label: "Column to split (name or number)", type: "text", placeholder: "place" },
    { name: "columns", label: "Columns to merge", type: "text", placeholder: "1, 2", hint: "Used only when merging." },
    { name: "separator", label: "Split on, or join with", type: "text", placeholder: ", " },
    { name: "name", label: "Name for the merged column", type: "text", placeholder: "merged" },
    { name: "headers", label: "First row is headers", type: "checkbox" },
  ],
  "line-tools": [
    { name: "input", label: "Lines", type: "textarea" },
    { name: "sort", label: "Sort", type: "select", options: [{ value: "none", label: "Do not sort" }, { value: "asc", label: "A to Z" }, { value: "desc", label: "Z to A" }] },
    { name: "textCase", label: "Case", type: "select", options: [{ value: "keep", label: "Leave case alone" }, { value: "lower", label: "lowercase" }, { value: "upper", label: "UPPERCASE" }, { value: "title", label: "Title Case" }] },
    { name: "trim", label: "Trim each line", type: "checkbox" },
    { name: "dropEmpty", label: "Remove empty lines", type: "checkbox" },
    { name: "dedupe", label: "Remove duplicate lines", type: "checkbox" },
  ],
  "regex-tester": [
    { name: "pattern", label: "Pattern", type: "text", placeholder: "(\\w+)@example\\.com" },
    { name: "flags", label: "Flags", type: "text", placeholder: "i", hint: "Letters such as i for case. A global search is used so every match is listed." },
    { name: "input", label: "Text", type: "textarea" },
  ],
  jmespath: [
    { name: "input", label: "JSON", type: "textarea" },
    { name: "expression", label: "JMESPath", type: "text", placeholder: "people[?age > `30`].name" },
  ],
  "html-table": [
    { name: "input", label: "HTML", type: "textarea", placeholder: "<table><tr><td>Ada</td></tr></table>" },
  ],
  "url-cleaner": [
    { name: "input", label: "URLs, one per line", type: "textarea" },
    { name: "extra", label: "Extra parameter names to remove", type: "text", placeholder: "ref, src", hint: "Comma-separated. Added on top of the common tracking names." },
    { name: "stripTracking", label: "Remove common tracking parameters", type: "checkbox" },
    { name: "stripAllQuery", label: "Remove the entire query string", type: "checkbox" },
    { name: "stripHash", label: "Remove the hash", type: "checkbox" },
    { name: "lowercaseHost", label: "Lowercase the host", type: "checkbox" },
    { name: "dropTrailingSlash", label: "Drop a trailing slash", type: "checkbox" },
    { name: "dedupe", label: "Remove duplicate URLs", type: "checkbox" },
    { name: "sort", label: "Sort the list", type: "checkbox" },
  ],
  "robots-tester": [
    { name: "robots", label: "robots.txt", type: "textarea" },
    { name: "url", label: "URL to test", type: "text", placeholder: "https://example.com/private" },
    { name: "agent", label: "User agent", type: "text", placeholder: "Googlebot" },
  ],
  "sitemap-builder": [
    { name: "input", label: "URLs, one per line", type: "textarea" },
    { name: "lastmod", label: "Last modified for every URL", type: "text", placeholder: "2026-12-07", hint: "Leave blank to omit the date. The page will not fill in today." },
  ],
  "sitemap-parser": [
    { name: "input", label: "Sitemap XML", type: "textarea" },
  ],
  "scrape-calculator": [
    { name: "pages", label: "Pages", type: "number", placeholder: "120" },
    { name: "requestsPerPage", label: "Requests per page", type: "number", placeholder: "1" },
    { name: "requestsPerSecond", label: "Requests per second", type: "number", placeholder: "2" },
    { name: "credits", label: "Credits you expect to spend", type: "number", placeholder: "120" },
    { name: "pricePerCredit", label: "Price you pay per credit", type: "number", placeholder: "0.01", hint: "Type the vendor's price yourself. This page does not look one up." },
  ],
  "cron-explainer": [
    { name: "expression", label: "Cron expression", type: "text", placeholder: "0 9 * * 1" },
  ],
};

export const examples: Record<string, Record<string, string>> = {
  "csv-to-json": { input: "name,city\nAda,Paris\nLin,Lima\n", delimiter: ",", headers: "on" },
  "json-to-csv": { input: '[\n  {"name": "Ada", "city": "Paris"},\n  {"name": "Lin", "city": "Lima"}\n]\n', delimiter: "," },
  "json-formatter": { input: '{"name":"Ada","skills":["csv","json"]}', mode: "pretty" },
  "json-yaml": { direction: "json-yaml", input: '{"name":"Ada","ok":true}' },
  "json-xml": { direction: "json-xml", input: '{"name":"Ada","ok":true}' },
  "csv-cleaner": { input: " name , city \n Ada , Paris \n Ada , Paris \n Lin , Lima \n", delimiter: ",", outputDelimiter: ",", trim: "on", dedupe: "on" },
  columns: { input: 'name,place\nAda,"Paris, France"\nLin,"Lima, Peru"\n', mode: "split", delimiter: ",", column: "place", separator: ", ", headers: "on" },
  "line-tools": { input: " banana \nApple\n banana \n\n", sort: "asc", textCase: "lower", trim: "on", dropEmpty: "on", dedupe: "on" },
  "regex-tester": { pattern: "(\\w+)@example\\.com", flags: "i", input: "Write ada@example.com or Lin@example.com today." },
  jmespath: { input: '{"people":[{"name":"Ada","age":36},{"name":"Bea","age":20}]}', expression: "people[?age > `30`].name" },
  "html-table": { input: "<table><tr><th>Name</th><th>City</th></tr><tr><td>Ada &amp; Co</td><td>Paris</td></tr></table>" },
  "url-cleaner": { input: "https://Example.com/docs/?utm_source=news&id=3#top\nhttps://example.com/docs/?id=3\nnot-a-url\n", stripTracking: "on", stripHash: "on", lowercaseHost: "on", dedupe: "on", sort: "on" },
  "robots-tester": { robots: "User-agent: *\nDisallow: /private\nAllow: /private/public\n\nUser-agent: BadBot\nDisallow: /\n", url: "https://example.com/private/public", agent: "Googlebot" },
  "sitemap-builder": { input: "https://example.com/\nhttps://example.com/docs\n", lastmod: "" },
  "sitemap-parser": { input: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://example.com/a?q=1&amp;b=2</loc></url>\n</urlset>\n' },
  "scrape-calculator": { pages: "120", requestsPerPage: "1", requestsPerSecond: "2", credits: "120", pricePerCredit: "0.01" },
  "cron-explainer": { expression: "0 9 * * 1" },
};

for (const tool of tools) {
  if (!formFields[tool.slug]) throw new Error(`Missing form for ${tool.slug}`);
  if (!examples[tool.slug]) throw new Error(`Missing example for ${tool.slug}`);
}
