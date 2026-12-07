import { stringifyCsv } from "./csv.ts";

export interface RegexMatch {
  full: string;
  groups: string[];
  index: number;
}

export interface RegexResult {
  ok: boolean;
  error?: string;
  matches: RegexMatch[];
  csv: string;
  truncated: boolean;
}

const MAX_MATCHES = 2000;
const MAX_TEXT = 200_000;

export function testRegex(pattern: string, flags: string, text: string): RegexResult {
  if (!pattern) return fail("Enter a pattern.");
  if (text.length > MAX_TEXT) return fail(`Paste at most ${MAX_TEXT.toLocaleString("en")} characters.`);
  const cleaned = [...new Set(flags.replace(/[^gimsuy]/g, "").split(""))].join("");
  const scanFlags = cleaned.includes("g") ? cleaned : `${cleaned}g`;
  let expression: RegExp;
  try {
    expression = new RegExp(pattern, scanFlags);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "That pattern is not valid.");
  }
  const matches: RegexMatch[] = [];
  let truncated = false;
  for (const match of text.matchAll(expression)) {
    if (matches.length >= MAX_MATCHES) {
      truncated = true;
      break;
    }
    if (match[0] === "" && expression.lastIndex === match.index) expression.lastIndex += 1;
    matches.push({
      full: match[0],
      groups: match.slice(1).map((group) => group ?? ""),
      index: match.index ?? 0,
    });
    if (match[0] === "") break;
  }
  const width = matches.reduce((max, match) => Math.max(max, match.groups.length), 0);
  const header = ["match", ...Array.from({ length: width }, (_, index) => `group_${index + 1}`)];
  const rows = [header, ...matches.map((match) => [match.full, ...match.groups, ...Array(width - match.groups.length).fill("")])];
  return { ok: true, matches, csv: matches.length ? stringifyCsv(rows) : "", truncated };
}

function fail(error: string): RegexResult {
  return { ok: false, error, matches: [], csv: "", truncated: false };
}
