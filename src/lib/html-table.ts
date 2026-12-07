import { stringifyCsv } from "./csv.ts";
import { decodeXml } from "./xml.ts";

export interface HtmlTable {
  rows: string[][];
  csv: string;
}

export function htmlTablesToCsv(html: string): HtmlTable[] {
  const source = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  const tables: HtmlTable[] = [];
  const tablePattern = /<table\b[^>]*>([\s\S]*?)<\/table>/gi;
  let tableMatch: RegExpExecArray | null;
  while ((tableMatch = tablePattern.exec(source))) {
    const rows = rowsFromHtml(tableMatch[1]);
    if (rows.length === 0) continue;
    tables.push({ rows, csv: stringifyCsv(rows) });
  }
  return tables;
}

function rowsFromHtml(inner: string): string[][] {
  const rows: string[][] = [];
  const rowPattern = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
  let rowMatch: RegExpExecArray | null;
  while ((rowMatch = rowPattern.exec(inner))) {
    const cells: string[] = [];
    const cellPattern = /<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi;
    let cellMatch: RegExpExecArray | null;
    while ((cellMatch = cellPattern.exec(rowMatch[1]))) {
      cells.push(cellText(cellMatch[1]));
    }
    if (cells.length) rows.push(cells);
  }
  return rows;
}

function cellText(html: string): string {
  const withBreaks = html.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|h[1-6])>/gi, "\n");
  const stripped = withBreaks.replace(/<[^>]+>/g, "");
  return decodeXml(stripped).replace(/\u00a0/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{2,}/g, "\n").trim();
}
