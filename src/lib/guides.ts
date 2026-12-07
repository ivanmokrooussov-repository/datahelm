import { requireProduct } from "./products.ts";
import { toolBySlug } from "./tools.ts";
import type { Product } from "./types.ts";

export interface GuideSection {
  h: string;
  p?: string[];
  ul?: string[];
  ol?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  h1: string;
  description: string;
  lede: string;
  sections: GuideSection[];
  related: string[];
  toolSlugs?: string[];
  productIds?: string[];
  links?: { href: string; label: string }[];
}

export const guides: Guide[] = [
  {
    slug: "is-web-scraping-legal",
    title: "Is web scraping legal? | DataHelm",
    h1: "Is web scraping legal?",
    description: "A plain-language overview of web scraping and the law. General information, not legal advice. Respect robots.txt and the site's terms.",
    lede: "This is general information, not legal advice. Laws differ by country, and a lawyer who knows your case is the person who can tell you what you may do.",
    sections: [
      {
        h: "Scraping is not one thing",
        p: [
          "Downloading a page is what a browser does. A scraper is a program that does a similar fetch, often many times, and saves the result. That can be fine, and it can also break a rule that applies to you.",
          "The questions that usually matter are: whose data is it, did they say you may take it, are you logging in, and what will you do with it afterwards.",
        ],
      },
      {
        h: "Terms of service and robots.txt",
        p: [
          "Many sites publish terms of service that limit automated collection. A court may or may not treat those terms as a contract you agreed to. That is one reason this page will not say “it is allowed”.",
          "robots.txt is a file that asks bots to stay away from some paths. It is not a law by itself. It is still the polite, expected place to look, and some laws and contracts point at it. DataHelm's robots.txt tester lets you paste the file and a URL. It does not download the file for you.",
        ],
      },
      {
        h: "Personal data and logins",
        p: [
          "A page of prices is different from a page of people's names, emails, or health details. Privacy laws can apply even when the page is public. Collect the smallest amount you need, and do not keep it longer than you need.",
          "A login, a paywall, or a technical barrier you were not given a way through is a different situation from reading a public page. Do not treat a bypass as a feature.",
        ],
      },
      {
        h: "A careful default",
        ul: [
          "Prefer an official API, an export button, or a data file the site already offers.",
          "Read robots.txt and the terms before you scale up.",
          "Go slowly. Identify the bot if the site asks crawlers to name themselves.",
          "Stop when the site tells you to stop.",
          "Ask a lawyer before you scrape something you would not want to explain in public.",
        ],
      },
    ],
    related: ["scrape-responsibly", "scraping-api-vs-your-own", "robots-txt-in-plain-language"],
    toolSlugs: ["robots-tester", "sitemap-parser"],
    links: [{ href: "https://indexhelm.pages.dev", label: "IndexHelm, for a broader software directory" }],
  },
  {
    slug: "scrape-responsibly",
    title: "How to scrape responsibly | DataHelm",
    h1: "How to scrape responsibly",
    description: "Practical habits for fetching public pages without hammering a site: robots.txt, rate, identity, and keeping only what you need.",
    lede: "Responsible scraping is mostly restraint. Fetch less, wait longer, and use a door the site already opened if there is one.",
    sections: [
      {
        h: "Start with the easy door",
        p: [
          "Before you write a scraper, look for an API, a CSV download, an RSS feed, or a sitemap. A sitemap is a list of URLs the site wants found. It is not permission to take every page, but it is a better starting list than guessing.",
        ],
      },
      {
        h: "Read robots.txt",
        p: [
          "The file lives at /robots.txt on the site. It groups rules by user agent. A long Disallow can block the path you wanted. Paste the file into the tester on this site, along with the URL and the user-agent string you will actually send.",
          "If the file says no, do not look for a trick that hides you. Change the plan or ask the site.",
        ],
      },
      {
        h: "Go slower than you can",
        p: [
          "A laptop can send hundreds of requests a second. Most small sites cannot answer that without pain. The cost calculator on this site turns “pages” and “requests per second” into a time, using only the numbers you type.",
          "A crawl-delay line in robots.txt is a hint, in seconds, not a promise. If you are unsure, one request every few seconds is a kinder default than as fast as the code will go.",
        ],
        ul: [
          "Fetch during the site's quiet hours if you know them.",
          "Cache pages you already have. Do not download the same URL in a loop.",
          "Back off when you see errors, especially 429 and 503.",
          "Put a real contact address in the user agent if you run a bot that is not a browser.",
        ],
      },
      {
        h: "Keep less",
        p: [
          "Save the fields you came for. Drop the rest. Do not store session cookies, personal notes, or anything behind a login unless you were given that access for this purpose.",
        ],
      },
    ],
    related: ["is-web-scraping-legal", "what-scraping-credits-mean", "robots-txt-in-plain-language"],
    toolSlugs: ["robots-tester", "scrape-calculator", "cron-explainer", "sitemap-builder"],
  },
  {
    slug: "scraping-api-vs-your-own",
    title: "Scraping API vs building your own scraper | DataHelm",
    h1: "Scraping API or your own scraper?",
    description: "When a scraping API is worth paying for, and when a small script you run yourself is enough. No scores and no invented prices.",
    lede: "A scraping API fetches the page for you and tries to get past blocks. Your own scraper is code you run, on a machine you control. The legal questions do not go away with either choice.",
    sections: [
      {
        h: "What you are actually buying",
        p: [
          "With your own scraper you pay for a computer, your time, and sometimes a proxy. You handle retries, browsers, and the day the site changes its HTML.",
          "With a scraping API you send a URL and get a response. The vendor rotates addresses, and sometimes renders JavaScript. You pay in credits. A credit is not always one page. The vendor's page is the place that says what a credit buys.",
        ],
      },
      {
        h: "A reasonable way to choose",
        ul: [
          "A few public pages, once: a script, or even copy and paste, is enough.",
          "Pages that need a real browser, or that block a normal request: an API or a hosted browser can be cheaper than a week of debugging.",
          "Data you must refresh every day: write down the volume first, then use the calculator with the vendor's credit price, which you type in yourself.",
          "Anything sensitive, logged-in, or personal: stop and read the legal guide before you pick a tool.",
        ],
      },
      {
        h: "Where the directory fits",
        p: [
          "The directory lists what each vendor's own page said about a free plan or a trial, and the official URL. It does not rank them. IndexHelm, the sister site, is a broad directory of AI software and already mentions some of these products. DataHelm is the working tools and the practical notes.",
        ],
      },
    ],
    related: ["what-scraping-credits-mean", "residential-vs-datacenter", "scrape-responsibly"],
    toolSlugs: ["scrape-calculator", "html-table", "csv-cleaner"],
    productIds: ["apify", "firecrawl", "scrapingbee", "zenrows", "zyte"],
    links: [
      { href: "/directory/", label: "The directory" },
      { href: "https://indexhelm.pages.dev", label: "IndexHelm" },
    ],
  },
  {
    slug: "residential-vs-datacenter",
    title: "Residential vs datacenter proxies | DataHelm",
    h1: "Residential and datacenter proxies",
    description: "What the two common proxy types are, in plain language, and what this site will not claim about them.",
    lede: "A proxy sends your request from a different IP address. Datacenter addresses come from hosting companies. Residential addresses are assigned the way a home internet connection is. That is the whole distinction.",
    sections: [
      {
        h: "Datacenter",
        p: [
          "These addresses live in a data center. They are often cheap and fast. A site that wants to block automated traffic can spot a whole block of them, because the block belongs to a host, not to a household.",
          "They are a normal fit for sites that expect bots, for monitoring your own servers, and for APIs that do not care where you are.",
        ],
      },
      {
        h: "Residential",
        p: [
          "These addresses look like home or office connections. Sites block them less often, and the traffic is usually priced by the gigabyte rather than by the address. That price is on the vendor's page. This guide does not copy a “typical” price, because the pages do not agree.",
          "Ask the vendor, in their own words, where the addresses come from. A serious page explains consent and sourcing. If the page will not say, treat that as a fact about the vendor.",
        ],
      },
      {
        h: "What a proxy does not do",
        ul: [
          "It does not make a blocked project legal.",
          "It does not hide you from the site if you log in as yourself.",
          "It does not fix a parser when the HTML changes.",
          "A free proxy list from a random page is a common way to hand your traffic to a stranger. The directory only links to vendors' own sites.",
        ],
      },
    ],
    related: ["scraping-api-vs-your-own", "scrape-responsibly", "is-web-scraping-legal"],
    productIds: ["webshare", "decodo", "oxylabs", "brightdata", "iproyal", "soax"],
    links: [{ href: "/categories/proxy/", label: "Proxy category" }],
  },
  {
    slug: "clean-a-messy-csv",
    title: "How to clean a messy CSV | DataHelm",
    h1: "How to clean a messy CSV",
    description: "A short routine for a CSV that will not open cleanly: delimiter, quotes, spaces, and duplicate rows. The cleaner runs in your browser.",
    lede: "Most “broken” spreadsheets are a delimiter, a quote, or a space. You can fix those on this site without uploading the file.",
    sections: [
      {
        h: "Look before you convert",
        p: [
          "Open the cleaner and paste a few dozen rows, not the whole export, until the table looks right. If every row is one cell, the delimiter is probably a semicolon or a tab. Change it and look again.",
        ],
      },
      {
        h: "The usual mess",
        ol: [
          "Spaces around values. Turn on trim.",
          "The same row twice. Turn on de-duplication. It compares the whole row after trimming.",
          "A comma inside a name. The field should be wrapped in quotes. The cleaner writes those quotes back when you export.",
          "A line break inside a quoted field. That is valid CSV. If a quote was never closed, the page says so instead of guessing.",
        ],
      },
      {
        h: "Then split or join",
        p: [
          "A “City, Country” column can be split into two. Two columns can be joined with a comma. Use the column tool after the file parses. Column 1 means the first column, not zero.",
        ],
      },
    ],
    related: ["csv-vs-json", "getting-started-with-no-code"],
    toolSlugs: ["csv-cleaner", "columns", "csv-to-json", "line-tools"],
  },
  {
    slug: "csv-vs-json",
    title: "CSV vs JSON | DataHelm",
    h1: "CSV and JSON, in plain language",
    description: "When a table file is enough, and when a JSON document is the better shape. Includes the converters on this site.",
    lede: "CSV is a table. JSON is a document that can nest. Use the one that matches the shape of the data, not the one that sounds more technical.",
    sections: [
      {
        h: "CSV",
        p: [
          "Each line is a row. Each comma, or whatever delimiter you chose, is a column. The first row is usually the names. A spreadsheet can open it. It is a poor fit for a list inside a cell, or for a record whose fields change from row to row.",
        ],
      },
      {
        h: "JSON",
        p: [
          "A JSON value can be a list, a record, a number, or text, and a record can contain another record. APIs speak it. People do not edit it by hand for long. If the file is one big array of similar objects, it converts to CSV cleanly. If it is deeply nested, the converter on this site puts the nested part into a cell as text, so you do not lose it.",
        ],
      },
      {
        h: "A simple rule",
        ul: [
          "Rows and columns, and a person will open it in a spreadsheet: CSV.",
          "Nested data, or a program will read it: JSON.",
          "You have one and need the other for a minute: use the converter, then check the first rows.",
        ],
      },
    ],
    related: ["clean-a-messy-csv", "getting-started-with-no-code"],
    toolSlugs: ["csv-to-json", "json-to-csv", "json-formatter", "json-yaml"],
  },
  {
    slug: "getting-started-with-no-code",
    title: "Getting started with no-code data automation | DataHelm",
    h1: "Getting started with no-code data automation",
    description: "A first automation for people who do not want to run a server: a trigger, an action, and a free plan you can actually read.",
    lede: "No-code here means a website where you connect two apps and say what should happen. You can do a useful job on a free plan if the job is small.",
    sections: [
      {
        h: "One job, two steps",
        p: [
          "Pick one annoyance. A new row in a sheet should become a message. A form should land in a table. Write that sentence down before you open a tool. If you cannot say it in one sentence, the automation is two automations.",
        ],
      },
      {
        h: "Words the pricing pages use",
        ul: [
          "Zapier counts a task when an action succeeds. The free plan on the pricing page is 100 tasks a month, and a free Zap has one trigger and one action.",
          "Make counts credits. The pricing FAQ says the free plan has 1,000 credits a month, and that most actions use one credit.",
          "n8n counts a whole workflow run as one execution, and also offers a community edition you host yourself.",
          "Pipedream's free plan is for building. The pricing page says production is not included.",
        ],
      },
      {
        h: "When no-code is the wrong tool",
        p: [
          "If you are copying a whole database every hour, look at a pipeline tool such as Airbyte, Fivetran, or Meltano. They are built to load data, not to post one message. dbt is a later step: it changes data that is already in the warehouse. It does not fetch the website.",
        ],
      },
    ],
    related: ["csv-vs-json", "clean-a-messy-csv", "scraping-api-vs-your-own"],
    toolSlugs: ["cron-explainer", "csv-cleaner"],
    productIds: ["zapier", "make", "n8n", "pipedream", "airbyte", "fivetran"],
    links: [{ href: "/collections/free-hosted-automation/", label: "Free hosted automation" }],
  },
  {
    slug: "robots-txt-in-plain-language",
    title: "robots.txt in plain language | DataHelm",
    h1: "robots.txt in plain language",
    description: "How to read a robots.txt file: user agents, Allow, Disallow, and why the longest match wins.",
    lede: "robots.txt is a text file that asks robots which paths they may fetch. It is a request. The tester on this site shows which rule matches the URL you paste.",
    sections: [
      {
        h: "The shape of the file",
        p: [
          "A file is a set of groups. Each group starts with one or more User-agent lines, then Allow and Disallow lines. A star as the user agent means everyone who did not match a more specific name.",
          "The path is matched against the URL's path. A star in the path means “anything here”. A dollar sign at the end means “the path ends here”. An empty Disallow means nothing is blocked for that group.",
        ],
      },
      {
        h: "Which rule wins",
        p: [
          "The tester follows a common reading of the spec. The longest user-agent name that matches the start of your agent wins over a star. Inside that group, the longest matching path wins. If Allow and Disallow are the same length, Allow wins.",
          "Crawl-delay is reported when the file has one. It is not a block.",
        ],
      },
    ],
    related: ["scrape-responsibly", "is-web-scraping-legal", "what-a-sitemap-is-for"],
    toolSlugs: ["robots-tester"],
  },
  {
    slug: "what-a-sitemap-is-for",
    title: "What a sitemap is for | DataHelm",
    h1: "What a sitemap is for",
    description: "A sitemap is a list of URLs in XML. How to build a small one, and how to pull the URLs back out.",
    lede: "A sitemap tells a search engine, or your own crawler, which addresses exist. It does not fetch them. It does not rank them.",
    sections: [
      {
        h: "The smallest useful file",
        p: [
          "The file is XML. Each page is a url element with a loc address inside. That is enough. Last-modified dates are optional. The builder on this site adds a date only when you type one, in the form 2026-12-07. It does not invent today's date.",
        ],
      },
      {
        h: "Reading one you already have",
        p: [
          "Paste the XML into the extractor. You get one address per line. From there the URL cleaner can strip tracking parameters before you do anything else. The extractor does not download a sitemap from the internet. If the site blocks copying, that is the end of the tool, on purpose.",
        ],
      },
    ],
    related: ["robots-txt-in-plain-language", "scrape-responsibly"],
    toolSlugs: ["sitemap-builder", "sitemap-parser", "url-cleaner"],
  },
  {
    slug: "what-scraping-credits-mean",
    title: "What scraping credits mean | DataHelm",
    h1: "What scraping credits mean",
    description: "Credits are the vendor's unit, not a universal page count. How to turn your own numbers into a time and a cost.",
    lede: "A credit is whatever that vendor's page says it is. On one site a plain page is one credit and a JavaScript page is five. On another, a credit is a dollar of platform use. Do not add them together.",
    sections: [
      {
        h: "Read the vendor's sentence",
        p: [
          "Before you estimate a bill, find the sentence that says what one successful request costs. Write down the credit count for the kind of page you actually need. A homepage and a logged-in search are not the same product.",
          "The directory records whether a free plan or a trial exists, and what the page said it covers. It does not keep a live price list. Prices move. The calculator waits for you to type the price.",
        ],
      },
      {
        h: "Time is separate from money",
        p: [
          "Time is pages, times requests per page, divided by how many requests you send each second. Money is credits times the price of a credit. The calculator does both and does not look up a rate.",
          "If the vendor charges for failures, or only for successes, that changes the credit count you should type. The page you are buying from is the one that knows.",
        ],
      },
    ],
    related: ["scraping-api-vs-your-own", "scrape-responsibly"],
    toolSlugs: ["scrape-calculator", "cron-explainer"],
    links: [{ href: "/directory/?category=Scraping", label: "Scraping directory" }],
  },
];

const guideSlugs = new Set<string>();
for (const guide of guides) {
  if (guideSlugs.has(guide.slug)) throw new Error(`Duplicate guide ${guide.slug}`);
  guideSlugs.add(guide.slug);
  for (const slug of guide.related) {
    if (!guides.some((item) => item.slug === slug)) throw new Error(`${guide.slug} links to a missing guide ${slug}`);
  }
  for (const slug of guide.toolSlugs ?? []) {
    if (!toolBySlug.has(slug)) throw new Error(`${guide.slug} links to a missing tool ${slug}`);
  }
  for (const id of guide.productIds ?? []) requireProduct(id);
}

export function guideProducts(guide: Guide): Product[] {
  return (guide.productIds ?? []).map((id) => requireProduct(id)).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}
