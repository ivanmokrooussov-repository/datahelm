import { siteUrl } from "../config.ts";
import { tools, type Tool } from "./tools.ts";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolLink {
  href: string;
  label: string;
}

export interface ToolPage {
  slug: string;
  /** Two or three sentences shown above the tool. */
  answer: string;
  /** What the worked example is demonstrating. */
  exampleNote: string;
  faqs: ToolFaq[];
  more?: ToolLink[];
}

const browser = "It runs in your browser, and nothing you paste is uploaded.";

export const toolPages: ToolPage[] = [
  {
    slug: "csv-to-json",
    answer: `CSV to JSON turns a pasted spreadsheet into a list of records. With the header option on, the first row becomes the field names, and you can set a one-character delimiter. ${browser}`,
    exampleNote: "Two data rows, with a header row and a comma delimiter. The result is a JSON array of two objects.",
    faqs: [
      {
        question: "Does the first row have to be the field names?",
        answer: "Only if you leave “First row is the field names” on. Turn it off and the result is an array of arrays, with the first row kept as data.",
      },
      {
        question: "Can a cell contain a comma or a line break?",
        answer: "Yes, when the cell is wrapped in double quotes. A quote inside a quoted cell is written as two quotes. A quoted field with no closing quote is reported as an error.",
      },
      {
        question: "What if a header cell is empty?",
        answer: "An empty header becomes column_1, column_2, and so on, using the column’s position.",
      },
      {
        question: "Is the CSV sent to a server?",
        answer: "No. The conversion runs on this device. DataHelm has no server that receives the paste.",
      },
    ],
    more: [{ href: "/guides/csv-vs-json/", label: "CSV and JSON, in plain language" }],
  },
  {
    slug: "json-to-csv",
    answer: `JSON to CSV turns a JSON array of objects, or one object, into a spreadsheet paste. Nested objects and arrays are written as JSON text inside the cell, not flattened into extra columns. ${browser}`,
    exampleNote: "An array of two objects with name and city. The result is a header row plus those two rows.",
    faqs: [
      {
        question: "What JSON shapes does it accept?",
        answer: "An array of objects, a single object, an array of arrays, or an array of plain values. An array of plain values becomes one column named value.",
      },
      {
        question: "What happens to a nested object?",
        answer: "It stays in the cell as JSON text. The tool does not invent extra columns for nested fields.",
      },
      {
        question: "Do missing keys get dropped?",
        answer: "The header is the union of the keys, in the order they first appear. A missing key becomes an empty cell.",
      },
      {
        question: "Is the JSON uploaded?",
        answer: "No. Parsing and the CSV are computed in your browser.",
      },
    ],
  },
  {
    slug: "json-formatter",
    answer: `The JSON formatter checks a paste, pretty-prints valid JSON with two-space indents, or squashes it onto one line. Invalid JSON is reported and is not repaired or guessed. ${browser}`,
    exampleNote: "A compact object with a name and a skills array. Pretty output breaks it across lines.",
    faqs: [
      {
        question: "Will it fix broken JSON?",
        answer: "No. If the paste is not valid JSON, the page shows the error and does not write a repaired document.",
      },
      {
        question: "What is the difference between pretty and one line?",
        answer: "Pretty inserts newlines and two-space indents. One line removes that extra whitespace. The values stay the same.",
      },
      {
        question: "Does it keep the original key order?",
        answer: "Yes. Formatting does not sort the keys.",
      },
      {
        question: "Can I paste a secret here?",
        answer: "The paste stays in the browser tab and is not uploaded to DataHelm. Closing the tab drops it. Do not paste a secret into a different website that saves a public copy.",
      },
      {
        question: "Where are the other formatters compared?",
        answer: "The best-free and alternatives pages compare this formatter with JSON Editor Online, JSON Formatter, and JSONLint, from those sites’ own pages.",
      },
    ],
    more: [
      { href: "/roundups/best-free-json-formatters/", label: "Best free JSON formatters" },
      { href: "/roundups/free-json-formatter-alternatives/", label: "Free JSON formatter alternatives" },
    ],
  },
  {
    slug: "json-yaml",
    answer: `JSON and YAML converts JSON to YAML, or YAML back to JSON, with a real YAML parser where indentation matters on the way back. A document that does not parse is reported, not replaced with a guess. ${browser}`,
    exampleNote: "A small JSON object converted to YAML. Switch the direction to parse YAML back into JSON.",
    faqs: [
      {
        question: "Which way does it convert?",
        answer: "Choose JSON to YAML or YAML to JSON. The same box is the input for whichever direction you picked.",
      },
      {
        question: "Why did my YAML fail?",
        answer: "The parser cares about indentation and structure. A tab in the wrong place, or a value that is not valid YAML, stops the conversion and the page says so.",
      },
      {
        question: "Does it upload the document?",
        answer: "No. Both directions run in your browser.",
      },
    ],
  },
  {
    slug: "json-xml",
    answer: `JSON and XML converts a JSON value into a simple XML document, or XML back into JSON, with repeated element names becoming arrays on the way back. It is a practical converter for ordinary elements, not every corner of the XML specification. ${browser}`,
    exampleNote: "A JSON object with a name and a boolean, written out as XML elements.",
    faqs: [
      {
        question: "How are JSON objects written as XML?",
        answer: "Object keys become element names. Nested objects become nested elements. Characters that are special in XML, such as an ampersand, are escaped.",
      },
      {
        question: "What comes back from XML?",
        answer: "Elements become object keys. If the same name is repeated, those values come back as an array.",
      },
      {
        question: "Will every XML file round-trip perfectly?",
        answer: "No. Attributes, namespaces, and other XML features are outside this converter. Use it for simple element trees.",
      },
      {
        question: "Is the document uploaded?",
        answer: "No. The conversion runs on this device.",
      },
    ],
  },
  {
    slug: "csv-cleaner",
    answer: `The CSV cleaner trims spaces around cells, drops duplicate rows, and can write a different delimiter. Quotes are repaired in the output when a field contains the delimiter or a line break. ${browser}`,
    exampleNote: "Four rows with extra spaces and one repeated row. Trim and dedupe leave the header plus two data rows.",
    faqs: [
      {
        question: "Which row counts as a duplicate?",
        answer: "A later row that matches an earlier row cell for cell, after trimming if that option is on. The first copy is kept.",
      },
      {
        question: "Can I change the delimiter?",
        answer: "Yes. Set the delimiter in the paste, and the delimiter to write. Each one must be a single character.",
      },
      {
        question: "Does it invent missing cells?",
        answer: "No. It only trims, drops exact duplicate rows, and rewrites the delimiter. It does not fill a blank with a guessed value.",
      },
      {
        question: "Is the file uploaded?",
        answer: "No. Open the paste here. Nothing is sent to DataHelm.",
      },
    ],
    more: [{ href: "/guides/clean-a-messy-csv/", label: "How to clean a messy CSV" }],
  },
  {
    slug: "columns",
    answer: `The column tool splits one column into several, or joins columns into one. Name the column, or use its number, and if the first row is headers you can use the header text. ${browser}`,
    exampleNote: "A place column of “City, Country” values, split on a comma and a space, with the header row kept as names.",
    faqs: [
      {
        question: "How do I point at a column?",
        answer: "With headers on, type the header name. You can also type a column number. The split field is used when splitting. The merge field is the list of columns to join.",
      },
      {
        question: "What are the new headers after a split?",
        answer: "The pieces are named from the original header, with _1, _2, and so on.",
      },
      {
        question: "Does a merge keep the other columns?",
        answer: "The merged value is written under the name you type. Use the column list to say which columns go into it.",
      },
      {
        question: "Is the CSV uploaded?",
        answer: "No. Splitting and merging run in your browser.",
      },
    ],
  },
  {
    slug: "line-tools",
    answer: `Lines, sort, and case cleans a list: trim each line, drop blanks, remove duplicates, sort, and change case. Duplicate removal keeps the first copy. ${browser}`,
    exampleNote: "A short list with a repeated line, a blank line, and mixed case. Trim, drop blanks, dedupe, sort A to Z, and lowercase.",
    faqs: [
      {
        question: "Which duplicate is kept?",
        answer: "The first copy. Later copies of the same line are removed when that option is on.",
      },
      {
        question: "Does sort happen before or after the case change?",
        answer: "Case is applied, then the sort you chose. Sorting A to Z uses the resulting text.",
      },
      {
        question: "What is it for?",
        answer: "URL lists, keyword lists, and log pastes. It does not fetch any of the lines.",
      },
      {
        question: "Is the list uploaded?",
        answer: "No. The whole list stays in the browser.",
      },
    ],
  },
  {
    slug: "regex-tester",
    answer: `The regex tester runs a JavaScript regular expression against the text you paste and lists each match and capture group as CSV. The search is global, so every match is listed, up to 2,000. ${browser}`,
    exampleNote: "A pattern with two capture groups, run against a sentence that contains two addresses at example.com.",
    faqs: [
      {
        question: "Which regex dialect is this?",
        answer: "JavaScript regular expressions, the ones a browser already supports. A pattern the browser rejects is shown as an error.",
      },
      {
        question: "Do I need to type the global flag?",
        answer: "No. The search lists every match. Other flags, such as i for case, are the letters you type in the flags box.",
      },
      {
        question: "How are captures saved?",
        answer: "The result is CSV. Each match is a row, and each capture group is a cell.",
      },
      {
        question: "Is there a limit?",
        answer: "Yes. Listing stops after 2,000 matches, and the page says so.",
      },
      {
        question: "Is the text uploaded?",
        answer: "No. The pattern and the text stay on this device.",
      },
    ],
  },
  {
    slug: "jmespath",
    answer: `The JMESPath tester runs a JMESPath expression against a JSON document in the page and shows the result. A bad document or a bad expression is reported rather than replaced with a guess. ${browser}`,
    exampleNote: "A people array filtered to ages over 30, returning the matching names.",
    faqs: [
      {
        question: "What is JMESPath?",
        answer: "A query language for JSON. The expression box is the query. The other box is the document.",
      },
      {
        question: "Does this call a JMESPath website?",
        answer: "No. The query runs in your browser. The document is not sent to DataHelm or to jmespath.org.",
      },
      {
        question: "What if the JSON or the expression is wrong?",
        answer: "The page shows the error. It does not invent a result.",
      },
      {
        question: "Can I use this on a file from a scrape?",
        answer: "Yes. Paste the JSON you already have. This page does not fetch a URL for you.",
      },
    ],
  },
  {
    slug: "html-table",
    answer: `HTML table to CSV pulls every table out of HTML you paste and writes each one as CSV. It does not fetch the website, and it does not treat a script as a table. ${browser}`,
    exampleNote: "One table with a header and a cell that contains an escaped ampersand. The CSV shows the decoded text.",
    faqs: [
      {
        question: "Will it download a page if I paste a URL?",
        answer: "No. Paste the HTML itself. A bare URL is not fetched.",
      },
      {
        question: "What if the page has several tables?",
        answer: "Each table becomes CSV. The preview grid shows the first one, and the text includes the rest.",
      },
      {
        question: "Are script tags included?",
        answer: "No. A script is not read as a table, even if the script text contains commas.",
      },
      {
        question: "Is the HTML uploaded?",
        answer: "No. The extraction runs in your browser.",
      },
    ],
  },
  {
    slug: "url-cleaner",
    answer: `The URL list cleaner strips tracking parameters, hashes, and duplicate URLs from a list you paste, one URL per line. Lines that are not full http or https URLs are listed separately and are not rewritten. ${browser}`,
    exampleNote: "Two copies of the same docs URL, one with a utm_source parameter and a hash, plus a line that is not a URL. Tracking, hash, case, and the duplicate are removed.",
    faqs: [
      {
        question: "Which parameters are removed?",
        answer: "With the tracking option on, common names such as utm_source, utm_medium, and utm_campaign are removed. The extra box adds names you type. “Remove the entire query string” drops every parameter.",
      },
      {
        question: "What happens to a line that is not a URL?",
        answer: "It is skipped and named. Only full http and https URLs are kept.",
      },
      {
        question: "Does it open the URLs?",
        answer: "No. It only rewrites the text. It does not request the pages.",
      },
      {
        question: "Is the list uploaded?",
        answer: "No. Cleaning runs on this device.",
      },
    ],
  },
  {
    slug: "robots-tester",
    answer: `The robots.txt tester says whether a URL is allowed for a user agent and names the group and the rule that matched. It uses only the file you paste and does not download robots.txt. ${browser}`,
    exampleNote: "A file that blocks /private and allows /private/public. The tested URL is the allowed path, for Googlebot.",
    faqs: [
      {
        question: "Does this fetch robots.txt?",
        answer: "No. Paste the file, the URL, and the user agent. If you want the live file, copy it yourself first.",
      },
      {
        question: "Which rule wins?",
        answer: "The longest matching rule in the group that applies to that user agent. A more specific Allow can beat a shorter Disallow.",
      },
      {
        question: "Is an allowed result permission to scrape?",
        answer: "No. The page only reads the file you pasted. It is not legal advice, and robots.txt is not itself a grant of permission.",
      },
      {
        question: "What does Blocked mean?",
        answer: "The matching rule disallows that path for that user agent. The page also names the group and the rule.",
      },
      {
        question: "Is the file uploaded?",
        answer: "No. The test runs in your browser.",
      },
    ],
    more: [{ href: "/guides/robots-txt-in-plain-language/", label: "robots.txt in plain language" }],
  },
  {
    slug: "sitemap-builder",
    answer: `The sitemap builder writes sitemap.xml from a list of URLs, one per line, and names any line that is not a full URL. A last-modified date is written only when you type one. ${browser}`,
    exampleNote: "Two example.com URLs and a blank last-modified field, so the XML lists the addresses and does not invent today’s date.",
    faqs: [
      {
        question: "Will it fill in today’s date?",
        answer: "No. Leave last modified blank and the XML omits lastmod. Type a date only when you want that exact value on every URL.",
      },
      {
        question: "What is skipped?",
        answer: "A line that is not a valid absolute URL. The page names the skipped lines.",
      },
      {
        question: "Does it crawl the site to discover URLs?",
        answer: "No. It only uses the list you paste.",
      },
      {
        question: "Is the list uploaded?",
        answer: "No. The XML is built in your browser.",
      },
    ],
    more: [{ href: "/guides/what-a-sitemap-is-for/", label: "What a sitemap is for" }],
  },
  {
    slug: "sitemap-parser",
    answer: `The sitemap URL extractor lists every loc address in sitemap XML you paste and decodes XML escapes such as an ampersand. It does not download the sitemap. ${browser}`,
    exampleNote: "A one-address sitemap whose loc contains an encoded ampersand. The result is the decoded URL.",
    faqs: [
      {
        question: "Does it fetch a sitemap URL?",
        answer: "No. Paste the XML. A sitemap index is not downloaded child by child.",
      },
      {
        question: "What is extracted?",
        answer: "The text of each loc element. Other tags are not turned into a report.",
      },
      {
        question: "Why did an ampersand change?",
        answer: "XML writes an ampersand as an escape. The extractor turns that back into an ampersand in the URL.",
      },
      {
        question: "Is the XML uploaded?",
        answer: "No. Extraction runs on this device.",
      },
    ],
  },
  {
    slug: "scrape-calculator",
    answer: `The scrape calculator estimates how long a crawl takes and what the credits cost, using only the numbers you type. It does not look up a vendor’s price. ${browser}`,
    exampleNote: "120 pages, 1 request each, 2 requests a second, 120 credits at 0.01 each. Time and cost are those figures, not a quote.",
    faqs: [
      {
        question: "Where does the price come from?",
        answer: "From the price-per-credit box. The page has no rate card and does not call a vendor.",
      },
      {
        question: "What does the time mean?",
        answer: "Total requests divided by the requests-per-second you typed. It is a steady-rate estimate, not a measurement of a live site.",
      },
      {
        question: "Why did it refuse a zero speed?",
        answer: "Requests per second must be above zero. Dividing by zero is not a duration.",
      },
      {
        question: "Are the numbers uploaded?",
        answer: "No. The estimate is computed in your browser.",
      },
    ],
    more: [
      { href: "/collections/free-scraping-allowance/", label: "Best for a free scraping allowance" },
      { href: "/compare/scraperapi-vs-brightdata/", label: "ScraperAPI vs Bright Data" },
      { href: "/guides/what-scraping-credits-mean/", label: "What scraping credits mean" },
    ],
  },
  {
    slug: "cron-explainer",
    answer: `The cron explainer reads a five-field cron expression, or six fields with seconds first, and says what it means in UTC. The next run times are calculated in your browser from the moment you press Run. ${browser}`,
    exampleNote: "0 9 * * 1 is 09:00 UTC on Monday. The sample runs below are counted from 7 December 2026 at 08:00 UTC, so this written example does not move. The form uses the current time when you press Run.",
    faqs: [
      {
        question: "Which timezone is used?",
        answer: "UTC. The summary and the next runs are not converted to your local zone.",
      },
      {
        question: "Can I use L, W, or #?",
        answer: "No. Those letters are rejected. Use stars, lists, ranges, and steps.",
      },
      {
        question: "How many fields?",
        answer: "Five: minute, hour, day of the month, month, day of the week. Or six, with seconds first.",
      },
      {
        question: "Why is the example pinned to a date?",
        answer: "Next runs depend on the clock. The example on this page is counted from 7 December 2026 at 08:00 UTC so the text stays still. Press Run to calculate from now.",
      },
      {
        question: "Is the expression uploaded?",
        answer: "No. The explanation is computed in your browser.",
      },
    ],
  },
];

const bySlug = new Map(toolPages.map((page) => [page.slug, page]));

export function requireToolPage(slug: string): ToolPage {
  const page = bySlug.get(slug);
  if (!page) throw new Error(`Missing answer page for ${slug}`);
  return page;
}

export function toolJsonLd(tool: Tool, page: ToolPage): Record<string, unknown>[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.name,
      description: page.answer,
      url: new URL(`/tools/${tool.slug}/`, siteUrl).href,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      isAccessibleForFree: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];
}

for (const tool of tools) {
  if (!bySlug.has(tool.slug)) throw new Error(`Missing answer page for ${tool.slug}`);
}

for (const page of toolPages) {
  if (bySlug.get(page.slug) !== page) throw new Error(`Duplicate tool page ${page.slug}`);
  const sentences = page.answer.split(/(?<=[.])\s+/).filter(Boolean);
  if (sentences.length < 2 || sentences.length > 3) throw new Error(`${page.slug} answer should be 2 or 3 sentences`);
  if (page.faqs.length < 3 || page.faqs.length > 5) throw new Error(`${page.slug} needs 3 to 5 FAQs`);
  for (const faq of page.faqs) {
    if (!faq.question.endsWith("?")) throw new Error(`${page.slug} question must end with ?`);
    if (faq.answer.length < 20) throw new Error(`${page.slug} answer is too short`);
  }
}
