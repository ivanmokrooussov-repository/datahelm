export type LineSort = "none" | "asc" | "desc";
export type LineCase = "keep" | "upper" | "lower" | "title";

export interface LineOptions {
  dedupe: boolean;
  sort: LineSort;
  textCase: LineCase;
  trim: boolean;
  dropEmpty: boolean;
}

export function transformLines(input: string, options: LineOptions): { text: string; before: number; after: number } {
  let lines = input.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  const before = lines.length;
  if (options.trim) lines = lines.map((line) => line.trim());
  if (options.dropEmpty) lines = lines.filter((line) => line !== "");
  if (options.dedupe) {
    const seen = new Set<string>();
    lines = lines.filter((line) => {
      if (seen.has(line)) return false;
      seen.add(line);
      return true;
    });
  }
  if (options.textCase === "upper") lines = lines.map((line) => line.toUpperCase());
  if (options.textCase === "lower") lines = lines.map((line) => line.toLowerCase());
  if (options.textCase === "title") lines = lines.map(titleCase);
  if (options.sort === "asc") lines = [...lines].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base", numeric: true }));
  if (options.sort === "desc") lines = [...lines].sort((a, b) => b.localeCompare(a, "en", { sensitivity: "base", numeric: true }));
  return { text: lines.join("\n"), before, after: lines.length };
}

function titleCase(line: string): string {
  return line.replace(/\S+/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}
