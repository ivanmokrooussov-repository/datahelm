import { mergeColumns, splitColumn } from "../lib/columns.ts";
import { formatJson, jsonToXmlText, jsonToYaml, xmlToJsonText, yamlToJson } from "../lib/convert.ts";
import { estimateScrape } from "../lib/cost.ts";
import { explainCron } from "../lib/cron.ts";
import { cleanCsv, csvToJson, jsonToCsv, parseCsv } from "../lib/csv.ts";
import { formatDuration, formatMoney } from "../lib/format.ts";
import { htmlTablesToCsv } from "../lib/html-table.ts";
import { runJmesPath } from "../lib/query.ts";
import { testRegex } from "../lib/regex.ts";
import { testRobots } from "../lib/robots.ts";
import { buildSitemap, extractSitemapUrls } from "../lib/sitemap.ts";
import { transformLines, type LineCase, type LineSort } from "../lib/text.ts";
import { cleanUrlList } from "../lib/urls.ts";

export interface ToolOutput {
  ok: boolean;
  error?: string;
  text?: string;
  table?: string[][];
  notes?: string[];
  tone?: "good" | "bad" | "neutral";
  filename?: string;
}

const on = (value: string | undefined) => value === "on" || value === "true" || value === "yes";
const text = (fields: Record<string, string>, name: string) => fields[name] ?? "";
const delim = (value: string | undefined, fallback = ",") => (value && value.length ? value : fallback);

export function runTool(slug: string, fields: Record<string, string>): ToolOutput {
  try {
    switch (slug) {
      case "csv-to-json": {
        const json = csvToJson(text(fields, "input"), { delimiter: delim(fields.delimiter), headers: on(fields.headers) });
        return { ok: true, text: JSON.stringify(json, null, 2), filename: "data.json" };
      }
      case "json-to-csv": {
        const csv = jsonToCsv(text(fields, "input"), delim(fields.delimiter));
        return { ok: true, text: csv, table: parseCsv(csv, { delimiter: delim(fields.delimiter) }), filename: "data.csv" };
      }
      case "json-formatter": {
        const result = formatJson(text(fields, "input"), fields.mode === "mini" ? null : 2);
        return result.ok ? { ok: true, text: result.text, filename: "data.json" } : { ok: false, error: result.error };
      }
      case "json-yaml": {
        const result = fields.direction === "yaml-json" ? yamlToJson(text(fields, "input")) : jsonToYaml(text(fields, "input"));
        return result.ok ? { ok: true, text: result.text, filename: fields.direction === "yaml-json" ? "data.json" : "data.yaml" } : { ok: false, error: result.error };
      }
      case "json-xml": {
        const result = fields.direction === "xml-json" ? xmlToJsonText(text(fields, "input")) : jsonToXmlText(text(fields, "input"));
        return result.ok ? { ok: true, text: result.text, filename: fields.direction === "xml-json" ? "data.json" : "data.xml" } : { ok: false, error: result.error };
      }
      case "csv-cleaner": {
        const cleaned = cleanCsv(text(fields, "input"), {
          delimiter: delim(fields.delimiter),
          outputDelimiter: delim(fields.outputDelimiter, delim(fields.delimiter)),
          trim: on(fields.trim),
          dedupe: on(fields.dedupe),
        });
        const notes = [`${cleaned.rows.length} rows in the result.`];
        if (on(fields.dedupe)) notes.push(`${cleaned.removed} duplicate row${cleaned.removed === 1 ? "" : "s"} removed.`);
        return { ok: true, text: cleaned.csv, table: cleaned.rows, notes, filename: "cleaned.csv" };
      }
      case "columns": {
        const headers = on(fields.headers);
        const delimiter = delim(fields.delimiter);
        const csv = fields.mode === "merge"
          ? mergeColumns(text(fields, "input"), { delimiter, columns: text(fields, "columns"), separator: fields.separator ?? "", headers, name: text(fields, "name") })
          : splitColumn(text(fields, "input"), { delimiter, column: text(fields, "column"), separator: fields.separator ?? "", headers });
        return { ok: true, text: csv, table: parseCsv(csv, { delimiter }), filename: "columns.csv" };
      }
      case "line-tools": {
        const result = transformLines(text(fields, "input"), {
          dedupe: on(fields.dedupe),
          sort: (fields.sort || "none") as LineSort,
          textCase: (fields.textCase || "keep") as LineCase,
          trim: on(fields.trim),
          dropEmpty: on(fields.dropEmpty),
        });
        return { ok: true, text: result.text, notes: [`${result.before} lines in, ${result.after} lines out.`], filename: "lines.txt" };
      }
      case "regex-tester": {
        const result = testRegex(text(fields, "pattern"), text(fields, "flags"), text(fields, "input"));
        if (!result.ok) return { ok: false, error: result.error };
        const notes = [`${result.matches.length} match${result.matches.length === 1 ? "" : "es"}.`];
        if (result.truncated) notes.push("Stopped after 2,000 matches.");
        if (!result.matches.length) notes.push("Nothing matched. Check the pattern and the flags.");
        return { ok: true, text: result.csv, table: result.csv ? parseCsv(result.csv) : undefined, notes, filename: "matches.csv" };
      }
      case "jmespath": {
        const result = runJmesPath(text(fields, "input"), text(fields, "expression"));
        return result.ok ? { ok: true, text: result.text, filename: "query.json" } : { ok: false, error: result.error };
      }
      case "html-table": {
        const tables = htmlTablesToCsv(text(fields, "input"));
        if (!tables.length) return { ok: false, error: "No table was found. Paste HTML that includes a table tag." };
        const textOut = tables.map((table, index) => (tables.length > 1 ? `# Table ${index + 1}\n${table.csv}` : table.csv)).join("\n\n");
        return { ok: true, text: textOut, table: tables[0].rows, notes: [`${tables.length} table${tables.length === 1 ? "" : "s"} found. The grid shows the first one.`], filename: "tables.csv" };
      }
      case "url-cleaner": {
        const result = cleanUrlList(text(fields, "input"), {
          stripTracking: on(fields.stripTracking),
          stripAllQuery: on(fields.stripAllQuery),
          stripHash: on(fields.stripHash),
          lowercaseHost: on(fields.lowercaseHost),
          dropTrailingSlash: on(fields.dropTrailingSlash),
          dedupe: on(fields.dedupe),
          sort: on(fields.sort),
          extraParams: text(fields, "extra").split(/[,\s]+/),
        });
        const notes = [`${result.urls.length} URL${result.urls.length === 1 ? "" : "s"} kept.`, `${result.removedParams} parameter${result.removedParams === 1 ? "" : "s"} removed.`];
        if (result.rejected.length) notes.push(`${result.rejected.length} line${result.rejected.length === 1 ? "" : "s"} skipped: ${result.rejected.map((item) => item.line).join(", ")}.`);
        return { ok: true, text: result.urls.join("\n"), notes, filename: "urls.txt" };
      }
      case "robots-tester": {
        const result = testRobots(text(fields, "robots"), text(fields, "url"), text(fields, "agent"));
        const notes = [`Group: ${result.group}.`, `Rule: ${result.rule}.`, result.reason];
        if (result.crawlDelay) notes.push(`Crawl-delay on that group: ${result.crawlDelay}.`);
        return { ok: true, tone: result.allowed ? "good" : "bad", text: result.allowed ? "Allowed" : "Blocked", notes };
      }
      case "sitemap-builder": {
        const result = buildSitemap(text(fields, "input"), text(fields, "lastmod"));
        const notes = [`${result.urls.length} URL${result.urls.length === 1 ? "" : "s"} written.`];
        if (result.skipped.length) notes.push(`Skipped: ${result.skipped.join(", ")}.`);
        return { ok: true, text: result.xml, notes, filename: "sitemap.xml" };
      }
      case "sitemap-parser": {
        const urls = extractSitemapUrls(text(fields, "input"));
        if (!urls.length) return { ok: false, error: "No loc addresses were found in that XML." };
        return { ok: true, text: urls.join("\n"), notes: [`${urls.length} address${urls.length === 1 ? "" : "es"}.`], filename: "urls.txt" };
      }
      case "scrape-calculator": {
        const estimate = estimateScrape({
          pages: Number(fields.pages),
          requestsPerPage: Number(fields.requestsPerPage),
          requestsPerSecond: Number(fields.requestsPerSecond),
          credits: Number(fields.credits),
          pricePerCredit: Number(fields.pricePerCredit),
        });
        const lines = [
          `Requests: ${formatMoney(estimate.totalRequests)}`,
          `Time: ${formatDuration(estimate.seconds)} (${formatMoney(estimate.seconds)} seconds)`,
          `Cost: ${formatMoney(estimate.cost)}`,
          estimate.costPerPage === null ? "Cost per page: add a page count above zero." : `Cost per page: ${formatMoney(estimate.costPerPage)}`,
        ];
        return { ok: true, text: lines.join("\n"), notes: ["These figures use only the numbers in the form. They are not a quote from a vendor."] };
      }
      case "cron-explainer": {
        const result = explainCron(text(fields, "expression"), new Date(), 5);
        const notes = [...result.fields.map((field) => `${field.name}: ${field.raw} — ${field.text}`), ...result.notes];
        const upcoming = result.next.length ? result.next.map((stamp) => stamp.replace("T", " ").replace("Z", " UTC")).join("\n") : "No run in the next year matched this expression.";
        return { ok: true, text: `${result.summary}\n\nNext runs:\n${upcoming}`, notes };
      }
      default:
        return { ok: false, error: "That tool is not on this page." };
    }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "That could not be read." };
  }
}
