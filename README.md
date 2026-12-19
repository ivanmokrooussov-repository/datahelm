# DataHelm

DataHelm is a static website: free tools for CSV, JSON, and the small jobs around a scrape, plus a directory of scraping, proxy, and data-pipeline products. After you build it, the site is a folder of plain files. There is no server to run and no accounts. This site uses Cloudflare Web Analytics, which sets no cookies and does not track you across sites.

The tools run in the browser. Nothing you paste is uploaded. If a tool cannot read the text, it says so. It does not invent a result.

The directory facts live in `src/data/products.ts`. If a fact was not on the vendor's page, the file says `unknown`. It does not guess, and it does not store ratings. A starting price is copied only when the official pricing page showed one, into `starting_price`, with no dollar sign in the file.

This repository is not deployed. The site is meant to be published later at [https://datahelm.pages.dev](https://datahelm.pages.dev) by uploading the `dist` folder. Nothing in this repo turns publishing on.

[IndexHelm](https://indexhelm.pages.dev) is the sister directory of AI software. DataHelm does not copy that catalog. It links there when a broader list is the right next step.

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

## The folders

- `src/pages` — the pages a visitor opens.
- `src/components` — the header, footer, directory, tool form, and visit link.
- `src/lib` — the rules: categories, guides, comparisons, and the tool logic.
- `src/data/products.ts` — the directory facts.
- `src/config.ts` — the site name, the public address, the share image path, the contact link, and `affiliateLinks`.
- `public` — the icon, the share image, `robots.txt`, and the extra response headers.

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

The build writes `sitemap-index.xml` and a copy at `sitemap.xml`, so both addresses answer.

## Cloudflare Pages

Do not connect this repository to Git. When you are ready to publish, deploy by **Direct Upload**:

1. Install Node.js 22.
2. In this folder, run `npm install`, then `npm run build`.
3. In the Cloudflare dashboard, create or open a Pages project (the intended name is `datahelm`).
4. Upload the **contents** of the `dist` folder (Direct Upload).
5. Leave environment variables empty. The site does not use any.
6. Cloudflare Web Analytics is already included from `src/layouts/Base.astro`. It sets no cookies and does not track visitors across sites. Do not add a second analytics snippet.

There is no build command and no output-directory setting on Cloudflare’s side when you use Direct Upload. The output directory on your computer is `dist`.

If you later connect the Git repository instead of uploading by hand, the settings are:

- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: 22 (also recorded in `.node-version`)

The public address is set in two places. If you use a different domain, change both, then build and upload again:

- `site` in `astro.config.mjs`
- `siteUrl` in `src/config.ts`

The share image path is `ogImagePath` in `src/config.ts`. The layout is the only template that prints it.

Contact already points at `https://mokrooussov.gumroad.com`. Change `contactUrl` in `src/config.ts` if that address changes.
