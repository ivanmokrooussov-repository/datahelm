import { parseCsv, stringifyCsv } from "./csv.ts";

export function splitColumn(input: string, options: { delimiter?: string; column: string; separator: string; headers: boolean }): string {
  const delimiter = options.delimiter ?? ",";
  const rows = parseCsv(input, { delimiter });
  if (rows.length === 0) return "";
  const index = columnIndex(rows, options.column, options.headers);
  const separator = options.separator;
  if (!separator) throw new Error("Enter the characters to split on.");
  const headerOffset = options.headers ? 1 : 0;
  const widths = rows.slice(headerOffset).map((row) => (row[index] ?? "").split(separator).length);
  const parts = Math.max(1, ...widths);
  const next = rows.map((row, rowIndex) => {
    const pieces = (row[index] ?? "").split(separator);
    while (pieces.length < parts) pieces.push("");
    const expanded = pieces.slice(0, parts);
    if (options.headers && rowIndex === 0) {
      const name = row[index] || `column_${index + 1}`;
      for (let part = 0; part < parts; part++) expanded[part] = parts === 1 ? name : `${name}_${part + 1}`;
    }
    return [...row.slice(0, index), ...expanded, ...row.slice(index + 1)];
  });
  return stringifyCsv(next, delimiter);
}

export function mergeColumns(input: string, options: { delimiter?: string; columns: string; separator: string; headers: boolean; name: string }): string {
  const delimiter = options.delimiter ?? ",";
  const rows = parseCsv(input, { delimiter });
  if (rows.length === 0) return "";
  const indexes = options.columns.split(/[,\s]+/).map((part) => part.trim()).filter(Boolean).map((part) => columnIndex(rows, part, options.headers));
  if (indexes.length < 2) throw new Error("Name at least two columns to merge, such as 1, 2 or city, country.");
  const unique = [...new Set(indexes)].sort((a, b) => a - b);
  const header = options.name.trim() || "merged";
  const next = rows.map((row, rowIndex) => {
    const merged = unique.map((index) => row[index] ?? "").join(options.separator);
    const kept = row.filter((_, index) => !unique.includes(index));
    const value = options.headers && rowIndex === 0 ? header : merged;
    return [...kept, value];
  });
  return stringifyCsv(next, delimiter);
}

function columnIndex(rows: string[][], token: string, headers: boolean): number {
  const trimmed = token.trim();
  if (!trimmed) throw new Error("Name the column to use.");
  if (/^\d+$/.test(trimmed)) {
    const index = Number(trimmed) - 1;
    const width = Math.max(...rows.map((row) => row.length));
    if (index < 0 || index >= width) throw new Error(`There is no column ${trimmed}.`);
    return index;
  }
  if (!headers) throw new Error("Turn on “First row is headers” to use a column name, or use a column number.");
  const index = rows[0].findIndex((header) => header.trim().toLowerCase() === trimmed.toLowerCase());
  if (index === -1) throw new Error(`No header is named “${trimmed}”.`);
  return index;
}
