/**
 * Answer pages in the formats comparison and "best / alternatives" queries cite.
 * Third-party JSON facts were read from each product's own homepage on 19 December 2026.
 * Scraping comparisons live in src/lib/comparisons.ts and use the directory readings.
 */

export interface RoundupRow {
  name: string;
  href: string;
  cells: string[];
}

export interface RoundupLink {
  href: string;
  label: string;
}

export interface Roundup {
  slug: string;
  title: string;
  h1: string;
  description: string;
  verdict: string;
  lede: string;
  checkedLabel: string;
  columns: string[];
  rows: RoundupRow[];
  notes: string[];
  related: RoundupLink[];
}

export const roundupCheckedLabel = "Checked December 2026";

export const roundups: Roundup[] = [
  {
    slug: "best-free-json-formatters",
    title: "Best free JSON formatters | DataHelm",
    h1: "Best free JSON formatters",
    description: "A short verdict and a comparison of free JSON formatters, including DataHelm’s browser tool. Facts about the other sites are from their own pages. Checked December 2026.",
    verdict: "If the JSON must stay on your computer, use DataHelm’s formatter: it runs in the browser and does not upload the paste. Open JSON Editor Online when you also want a tree editor, and read its warning before you save to the cloud. Use JSON Formatter when you want conversion to XML, CSV, or YAML and you accept that a save without login is public. Use JSONLint when you want a validator that can also fetch a URL. This is not a paid ranking.",
    lede: "“Best” here means the page states what the tool does to the JSON, in words you can check. DataHelm’s row is this site. The other rows are only what those homepages said on 19 December 2026.",
    checkedLabel: roundupCheckedLabel,
    columns: ["Tool", "What its own page says", "Where the JSON goes"],
    rows: [
      {
        name: "DataHelm JSON formatter",
        href: "/tools/json-formatter/",
        cells: [
          "Free. Pretty-prints valid JSON with two-space indents, or squashes it to one line. Invalid JSON is reported and is not repaired.",
          "In the browser on this device. The paste is not uploaded, and DataHelm does not keep a copy.",
        ],
      },
      {
        name: "JSON Editor Online",
        href: "https://jsoneditoronline.org/",
        cells: [
          "The about text says the editor is completely free. It formats, and also offers a tree, a table, query, compare, repair, JSON Schema, and JSON to CSV. The same page says it can work with files up to 512 MB, and shows version 7.16.0.",
          "The FAQ says work stays in the browser and is not shared unless you save a cloud document. A cloud document is public to anyone with the document id. A subscription is what the privacy note says removes ads and cookies and allows a private cloud save.",
        ],
      },
      {
        name: "JSON Formatter",
        href: "https://jsonformatter.org/",
        cells: [
          "The page calls it free JSON formatting. It validates, shows a tree, and says it converts JSON to XML, CSV, and YAML. It also says validation happens in the browser and that no software install is required.",
          "The page says the last formatted JSON is stored in the browser’s local storage. It says a save without login becomes public, and that a login is required to make a saved copy private. It can also load JSON from a URL you put in the address.",
        ],
      },
      {
        name: "JSONLint",
        href: "https://jsonlint.com/",
        cells: [
          "The homepage presents a validator and reformatter. You can paste, type, or give it a URL. A compress control minifies. The homepage does not list a price. Maintainer credit on the page names Todd Garland.",
          "Not stated as local-only. The page says it can take a URL and validate the JSON there, so that path fetches an address you supply.",
        ],
      },
    ],
    notes: [
      "Checked December 2026. The three outside homepages were opened on 19 December 2026. A feature that was not on the page that day is not in the table.",
      "CodeBeautify and other formatters were left out because their pages were not opened for this table.",
      "None of the outside links is an affiliate link. DataHelm’s affiliate programs are listed on the affiliate disclosure page, and none of them is a JSON formatter.",
    ],
    related: [
      { href: "/roundups/free-json-formatter-alternatives/", label: "Free alternatives to JSON Formatter" },
      { href: "/tools/json-formatter/", label: "Open the DataHelm JSON formatter" },
      { href: "/tools/json-to-csv/", label: "JSON to CSV" },
      { href: "/tools/json-yaml/", label: "JSON and YAML" },
    ],
  },
  {
    slug: "free-json-formatter-alternatives",
    title: "Free JSON formatter alternatives | DataHelm",
    h1: "Free alternatives to JSON Formatter",
    description: "Alternatives to jsonformatter.org when you want to format JSON without a public save. Verdict first, then a comparison table. Checked December 2026.",
    verdict: "DataHelm is the alternative that never uploads the paste and has no public-save button. JSON Editor Online is the alternative when you want a tree editor, with its own warning that a cloud document is public to anyone who has the id. JSONLint is the alternative when you mainly want validation, including validation of a URL you supply. Stay with JSON Formatter if you want its XML, CSV, and YAML conversion and you will not save a private document without an account.",
    lede: "JSON Formatter (jsonformatter.org) is a free formatter whose own page says a save without login becomes public. The rows below are other free ways to format JSON, from pages opened on 19 December 2026, plus DataHelm.",
    checkedLabel: roundupCheckedLabel,
    columns: ["Alternative", "Use it when", "Limit stated on the page"],
    rows: [
      {
        name: "DataHelm JSON formatter",
        href: "/tools/json-formatter/",
        cells: [
          "You want pretty JSON or one line, and the text must not leave the browser.",
          "It does not repair invalid JSON, and it does not convert to XML or YAML. Those jobs are separate tools on this site.",
        ],
      },
      {
        name: "JSON Editor Online",
        href: "https://jsoneditoronline.org/",
        cells: [
          "You want formatting plus a tree, compare, repair, or a query.",
          "The FAQ says a cloud save is public to anyone with the document id. Private cloud saves are described as a subscription feature. Without a subscription the privacy note says the site uses cookies and tracking.",
        ],
      },
      {
        name: "JSONLint",
        href: "https://jsonlint.com/",
        cells: [
          "You want a validator and reformatter, or you want it to fetch JSON from a URL.",
          "The homepage does not list a price, and it does not say the document stays only on your device. Giving it a URL means it fetches that address.",
        ],
      },
      {
        name: "JSON Formatter",
        href: "https://jsonformatter.org/",
        cells: [
          "You want the site people usually mean by this name, including XML, CSV, and YAML conversion.",
          "Its own page says a save without login is public. Do not use that save for keys, passwords, or customer data.",
        ],
      },
    ],
    notes: [
      "Checked December 2026. Outside pages were read on 19 December 2026.",
      "This is not a list of every formatter on the web. A site whose homepage was not opened is not here.",
      "No affiliate link is used on this page.",
    ],
    related: [
      { href: "/roundups/best-free-json-formatters/", label: "Best free JSON formatters" },
      { href: "/tools/json-formatter/", label: "DataHelm JSON formatter" },
      { href: "/tools/json-xml/", label: "JSON and XML on DataHelm" },
      { href: "/tools/json-yaml/", label: "JSON and YAML on DataHelm" },
    ],
  },
];

const seen = new Set<string>();
for (const roundup of roundups) {
  if (seen.has(roundup.slug)) throw new Error(`Duplicate roundup ${roundup.slug}`);
  seen.add(roundup.slug);
  if (!roundup.verdict.startsWith("If") && !roundup.verdict.startsWith("DataHelm")) {
    throw new Error(`${roundup.slug} verdict should open with the recommendation`);
  }
  if (roundup.checkedLabel !== roundupCheckedLabel) throw new Error(`${roundup.slug} checked label`);
  if (roundup.rows.length < 3) throw new Error(`${roundup.slug} needs at least 3 rows`);
  for (const row of roundup.rows) {
    if (row.cells.length !== roundup.columns.length - 1) throw new Error(`${roundup.slug} row ${row.name} column count`);
  }
}
