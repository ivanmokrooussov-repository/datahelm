# DataHelm

DataHelm is live at [https://data.helmhubtools.com](https://data.helmhubtools.com). It is a free static website: browser tools for CSV, JSON, and the small jobs around a scrape, plus a directory of scraping, proxy, and data-pipeline products.

Visitors can:

- Convert CSV, JSON, YAML, and XML in the browser, without uploading the file.
- Clean a messy CSV, split a column, sort lines, and pull a table out of pasted HTML.
- Test a robots.txt file, build or read a sitemap, strip tracking parameters from URLs, and estimate scrape time and credit cost from numbers they type.
- Read plain-language guides on scraping, proxies, CSV files, and pipelines.
- Compare directory products on free-plan, pricing-model, and starting-price facts copied from each vendor’s own pages.

The tools run in the browser. Nothing you paste is uploaded. If a tool cannot read the text, it says so. It does not invent a result. This site uses Cloudflare Web Analytics, which sets no cookies and does not track you across sites.

The directory facts live in `src/data/products.ts`. If a fact was not on the vendor's page, the file says `unknown`. It does not guess, and it does not store ratings. A starting price is copied only when the official pricing page showed one, into `starting_price`, with no dollar sign in the file.

[IndexHelm](https://index.helmhubtools.com) is the sister directory of AI software. DataHelm does not copy that catalog. It links there when a broader list is the right next step.

## Update a product

1. Open `src/data/products.ts`.
2. Find the product by its `id` (for example `apify`).
3. Change the fields. Use `unknown` when the page did not say. Do not add a rating. Add `starting_price` only when you copied a starting price from the official pricing page, and put that page in `source_urls`. Write the amount as `USD 19` or `EUR 20`, never with a `$` character. Leave the price out when the page did not show one.
4. Set `date_verified` to the day you checked, as `YYYY-MM-DD`.
5. Put the pages you actually opened in `source_urls`.
6. Save, then build.

`free_tier` is `yes`, `trial_only`, `no`, or `unknown`. `yes` means a free plan you can keep was on the page. `trial_only` means a block of credits or a short window. `no` means the page said there is no free plan, or described an account that includes nothing to spend. `unknown` means the page did not say.

`open_source` is `yes` or `not_stated`. Put the license name in `free_note` when the page or the repository named it.

`official_url` is the vendor's own site, with no query string. Do not put a tracking URL in this file.

To add a product, copy a block, give it a new `id` (lowercase letters, numbers, hyphens), and use a category name from `src/lib/categories.ts`. The build stops if the category is new or the id is repeated.

## Add an affiliate URL

Once a program approves you, the tracking URL goes only in `affiliateLinks`. This build has entries for ScraperAPI, Webshare, Zyte, and Firecrawl. Do not copy a tracking URL into any other file.

1. Open `src/config.ts`.
2. Under `affiliateLinks`, add a line with the product id and your tracking URL:

```ts
export const affiliateLinks: Record<string, string> = {
  "example-product": "https://example.com/your-tracking-link",
};
```

3. Build again.

The visit link for that product then uses your URL, shows a small “affiliate” label, and sets `rel="sponsored noopener"`. Products without a line keep the official URL. Alphabetical order does not change. The footer disclosure is already on every page.

## Tools that did not make it in

No tool from the planned list was dropped. A button that fetches another site's robots.txt or sitemap was not added. Browsers block that read, and this site does not run a proxy. You paste the file instead. The query tool is JMESPath, using a small library, rather than a partial JSONPath dialect.

## IndexNow

The key file is `public/124490f06e19182b89a084390bee1214.txt`. After a deploy, you can submit the sitemap URLs with:

```bash
node scripts/submit-indexnow.mjs
```

Do not run that script from CI. The live key URL is `https://data.helmhubtools.com/124490f06e19182b89a084390bee1214.txt`.

## The folders

- `src/pages` — the pages a visitor opens.
- `src/components` — the header, footer, directory, tool form, and visit link.
- `src/lib` — the rules: categories, guides, comparisons, and the tool logic.
- `src/data/products.ts` — the directory facts.
- `src/config.ts` — the site name, the public address, the share image path, the contact link, and `affiliateLinks`.
- `public` — the icon, the share image, `robots.txt`, the IndexNow key, the extra response headers, and the CSV cleaner demo video.
- `scripts/submit-indexnow.mjs` — submits sitemap URLs to IndexNow. Run it by hand after a deploy.

## Build

You need Node.js 22.

```bash
npm install
npm test
npm run build
```

The finished site is the `dist` folder. Open it locally with:

```bash
npm run preview
```

`npm run dev` is only for editing on your own computer.

The build writes `sitemap-index.xml` and a copy at `sitemap.xml`, so both addresses answer. It also writes `llms.txt`.

## Cloudflare Pages

The public site is [https://data.helmhubtools.com](https://data.helmhubtools.com). The old `datahelm.pages.dev` address redirects there.

When you publish, deploy by **Direct Upload** or connect the Git repository:

1. Install Node.js 22.
2. In this folder, run `npm install`, then `npm run build`.
3. Upload the **contents** of the `dist` folder, or set the build command to `npm run build` and the output directory to `dist`.
4. Node.js version: 22 (also recorded in `.node-version`).
5. Leave environment variables empty. The site does not use any.
6. Cloudflare Web Analytics is already included from `src/layouts/Base.astro`. It sets no cookies and does not track visitors across sites. Do not add a second analytics snippet.

The public address is set in two places. If you use a different domain, change both, then build and upload again:

- `site` in `astro.config.mjs`
- `siteUrl` in `src/config.ts`

The share image path is `ogImagePath` in `src/config.ts`. The layout is the only template that prints it.

Contact is `hello@helmhubtools.com` and `https://mokrooussov.gumroad.com`. Change `contactEmail` or `contactUrl` in `src/config.ts` if those addresses change.
