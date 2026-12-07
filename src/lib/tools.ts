export interface Tool {
  slug: string;
  name: string;
  summary: string;
  description: string;
  group: string;
  /** Shown under the title. Every tool on this site is local. */
  localNote: string;
}

const local = "This runs in your browser. What you paste stays on this device. DataHelm has no server that receives it.";

export const tools: Tool[] = [
  { slug: "csv-to-json", name: "CSV to JSON", summary: "Turn a spreadsheet paste into a list of records.", description: "Paste CSV, pick the delimiter, and get JSON. The first row becomes the field names.", group: "Convert", localNote: local },
  { slug: "json-to-csv", name: "JSON to CSV", summary: "Turn a list of records into a spreadsheet paste.", description: "Paste a JSON array of objects, or one object, and download CSV. Nested values are kept as JSON text in the cell.", group: "Convert", localNote: local },
  { slug: "json-formatter", name: "JSON formatter", summary: "Check JSON, pretty-print it, or squash it onto one line.", description: "Paste JSON. The page tells you if it is valid, then formats or minifies it.", group: "Convert", localNote: local },
  { slug: "json-yaml", name: "JSON and YAML", summary: "Convert JSON to YAML, or YAML back to JSON.", description: "Both directions. The converter uses a real YAML parser, so indentation matters on the way back.", group: "Convert", localNote: local },
  { slug: "json-xml", name: "JSON and XML", summary: "Convert JSON to a simple XML document, or XML back to JSON.", description: "JSON objects become elements. Repeated names become arrays on the way back. This is a practical converter, not every corner of the XML spec.", group: "Convert", localNote: local },
  { slug: "csv-cleaner", name: "CSV cleaner", summary: "Trim cells, drop duplicate rows, and change the delimiter.", description: "Open a messy CSV, see the table, and write a cleaner file. Quotes are repaired when a field contains the delimiter or a line break.", group: "Clean", localNote: local },
  { slug: "columns", name: "Column splitter and merger", summary: "Split one column into several, or join columns into one.", description: "Use a column number or, if the first row is headers, a column name. Nothing is uploaded.", group: "Clean", localNote: local },
  { slug: "line-tools", name: "Lines, sort, and case", summary: "Remove duplicate lines, sort them, and change case.", description: "For URL lists, keyword lists, and log pastes. Duplicate removal keeps the first copy.", group: "Clean", localNote: local },
  { slug: "regex-tester", name: "Regex tester", summary: "Try a pattern and download the captures as CSV.", description: "Paste a regular expression and the text. Matches and capture groups are listed, and you can copy them as CSV.", group: "Clean", localNote: local },
  { slug: "jmespath", name: "JMESPath tester", summary: "Query a JSON document with JMESPath.", description: "Paste JSON and a JMESPath expression. The page runs the query in your browser and shows the result.", group: "Clean", localNote: local },
  { slug: "html-table", name: "HTML table to CSV", summary: "Pull tables out of HTML you paste.", description: "Paste a chunk of HTML. Each table becomes CSV. The page does not fetch the website.", group: "Clean", localNote: local },
  { slug: "url-cleaner", name: "URL list cleaner", summary: "Strip tracking parameters, hashes, and duplicate URLs.", description: "Paste one URL per line. Choose what to remove. Lines that are not full http or https URLs are listed separately.", group: "Scrape prep", localNote: local },
  { slug: "robots-tester", name: "robots.txt tester", summary: "See if a URL is allowed for a user agent.", description: "Paste a robots.txt file, a URL, and a user agent. The page says allowed or blocked, and which rule matched. It does not fetch the file.", group: "Scrape prep", localNote: local },
  { slug: "sitemap-builder", name: "Sitemap builder", summary: "Build a sitemap.xml from a list of URLs.", description: "Paste one URL per line. Invalid lines are skipped and named. An optional last-modified date is used only if you type one.", group: "Scrape prep", localNote: local },
  { slug: "sitemap-parser", name: "Sitemap URL extractor", summary: "Pull the page addresses out of a sitemap you paste.", description: "Paste sitemap XML. The page lists every loc address. It does not download the sitemap.", group: "Scrape prep", localNote: local },
  { slug: "scrape-calculator", name: "Scrape time and cost", summary: "Estimate how long a crawl takes and what the credits cost.", description: "You type the pages, the speed, the credits, and the price. The page does not look up a vendor's rates.", group: "Scrape prep", localNote: local },
  { slug: "cron-explainer", name: "Cron explainer", summary: "Read a cron expression in plain language, in UTC.", description: "For scheduling a scrape. Five fields, or six with seconds first. The next run times are calculated in your browser.", group: "Scrape prep", localNote: local },
];

export const toolGroups = [...new Set(tools.map((tool) => tool.group))];
export const toolBySlug = new Map(tools.map((tool) => [tool.slug, tool]));

const slugs = new Set<string>();
for (const tool of tools) {
  if (slugs.has(tool.slug)) throw new Error(`Duplicate tool ${tool.slug}`);
  slugs.add(tool.slug);
}
