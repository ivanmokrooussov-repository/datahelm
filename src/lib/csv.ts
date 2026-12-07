export interface ParseCsvOptions {
  delimiter?: string;
  trim?: boolean;
}

export function parseCsv(input: string, options: ParseCsvOptions = {}): string[][] {
  const delimiter = options.delimiter ?? ",";
  if (delimiter.length !== 1) throw new Error("The delimiter must be a single character.");
  const text = input.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  const pushField = () => {
    row.push(options.trim ? field.trim() : field);
    field = "";
  };

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"' && field === "") {
      inQuotes = true;
      continue;
    }
    if (char === delimiter) {
      pushField();
      continue;
    }
    if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      pushField();
      rows.push(row);
      row = [];
      continue;
    }
    field += char;
  }
  if (inQuotes) throw new Error("A quoted field is missing its closing quote.");
  if (field.length > 0 || row.length > 0) {
    pushField();
    rows.push(row);
  }
  return rows;
}

export function stringifyCsv(rows: string[][], delimiter = ","): string {
  if (delimiter.length !== 1) throw new Error("The delimiter must be a single character.");
  return rows.map((row) => row.map((cell) => escapeCell(cell ?? "", delimiter)).join(delimiter)).join("\n");
}

function escapeCell(cell: string, delimiter: string): string {
  if (cell.includes('"') || cell.includes(delimiter) || /[\n\r]/.test(cell)) {
    return `"${cell.replaceAll('"', '""')}"`;
  }
  return cell;
}

export function dedupeRows(rows: string[][]): { rows: string[][]; removed: number } {
  const seen = new Set<string>();
  const next: string[][] = [];
  for (const row of rows) {
    const key = JSON.stringify(row);
    if (seen.has(key)) continue;
    seen.add(key);
    next.push(row);
  }
  return { rows: next, removed: rows.length - next.length };
}

export interface CleanCsvOptions {
  delimiter?: string;
  outputDelimiter?: string;
  trim?: boolean;
  dedupe?: boolean;
}

export function cleanCsv(input: string, options: CleanCsvOptions = {}): { csv: string; rows: string[][]; removed: number } {
  let rows = parseCsv(input, { delimiter: options.delimiter, trim: options.trim });
  let removed = 0;
  if (options.dedupe) {
    const result = dedupeRows(rows);
    rows = result.rows;
    removed = result.removed;
  }
  return { csv: stringifyCsv(rows, options.outputDelimiter ?? options.delimiter ?? ","), rows, removed };
}

export function csvToJson(input: string, options: { delimiter?: string; headers?: boolean } = {}): unknown {
  const rows = parseCsv(input, { delimiter: options.delimiter });
  if (options.headers === false) return rows;
  if (rows.length === 0) return [];
  const headers = rows[0].map((header, index) => header.trim() || `column_${index + 1}`);
  return rows.slice(1).filter((row) => row.some((cell) => cell !== "")).map((row) => {
    const record: Record<string, string> = {};
    headers.forEach((header, index) => {
      record[header] = row[index] ?? "";
    });
    return record;
  });
}

export function jsonToCsv(input: string, delimiter = ","): string {
  const value = JSON.parse(input) as unknown;
  return stringifyCsv(jsonToRows(value), delimiter);
}

export function jsonToRows(value: unknown): string[][] {
  if (Array.isArray(value)) {
    if (value.length === 0) return [];
    if (value.every((item) => Array.isArray(item))) {
      return value.map((item) => (item as unknown[]).map(cellToString));
    }
    if (value.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
      const headers: string[] = [];
      for (const item of value) {
        for (const key of Object.keys(item as Record<string, unknown>)) {
          if (!headers.includes(key)) headers.push(key);
        }
      }
      const rows = [headers];
      for (const item of value) {
        const record = item as Record<string, unknown>;
        rows.push(headers.map((key) => cellToString(record[key])));
      }
      return rows;
    }
    return [["value"], ...value.map((item) => [cellToString(item)])];
  }
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const headers = Object.keys(record);
    return [headers, headers.map((key) => cellToString(record[key]))];
  }
  return [["value"], [cellToString(value)]];
}

function cellToString(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return JSON.stringify(value);
}
