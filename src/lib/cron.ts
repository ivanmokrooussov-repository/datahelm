const MONTHS: Record<string, number> = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const DAYS: Record<string, number> = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };

export interface CronField {
  name: string;
  raw: string;
  text: string;
}

export interface CronExplain {
  summary: string;
  fields: CronField[];
  next: string[];
  notes: string[];
  seconds: boolean;
}

const NAMES = ["minute", "hour", "day of the month", "month", "day of the week"] as const;
const RANGES = [
  [0, 59],
  [0, 23],
  [1, 31],
  [1, 12],
  [0, 7],
] as const;

export function explainCron(expression: string, from = new Date(), count = 5): CronExplain {
  const parts = expression.trim().split(/\s+/);
  if (parts.length < 5 || parts.length > 6) {
    throw new Error("Use 5 fields (minute hour day month weekday) or 6 fields with seconds first.");
  }
  const seconds = parts.length === 6;
  const raw = seconds ? parts : ["0", ...parts];
  if (raw.some((part) => /[LW#?]/.test(part))) {
    throw new Error("This explainer does not support L, W, #, or ?. Use stars, lists, ranges, and steps.");
  }
  const sets = raw.map((part, index) => parseField(part, index === 0 ? [0, 59] : RANGES[index - 1]));
  if (sets[5].has(7)) {
    sets[5].delete(7);
    sets[5].add(0);
  }
  const labels = seconds
    ? (["second", ...NAMES] as const)
    : NAMES;
  const shown = seconds ? raw : raw.slice(1);
  const fields: CronField[] = shown.map((part, index) => ({
    name: labels[index],
    raw: part,
    text: describeField(part, labels[index], index + (seconds ? 0 : 1), sets[index + (seconds ? 0 : 1)]),
  }));
  const notes = [
    "Times are in UTC. A server set to another zone will fire at a different wall-clock time.",
  ];
  if (seconds) notes.push("Six fields were found, so the first field is read as seconds.");
  const domRestricted = raw[3] !== "*";
  const dowRestricted = raw[5] !== "*";
  if (domRestricted && dowRestricted) {
    notes.push("Both the day-of-month and the weekday are restricted. Classic cron runs when either one matches.");
  }
  const summary = fields.map((field) => field.text).join("; ");
  const next = nextRuns(sets, from, count, domRestricted, dowRestricted);
  return { summary: sentence(summary), fields, next, notes, seconds };
}

function parseField(part: string, range: readonly [number, number]): Set<number> {
  const values = new Set<number>();
  for (const piece of part.split(",")) {
    if (!piece) throw new Error("A field is empty.");
    const stepSplit = piece.split("/");
    if (stepSplit.length > 2) throw new Error(`“${part}” has too many slashes.`);
    const step = stepSplit.length === 2 ? Number(stepSplit[1]) : 1;
    if (!Number.isInteger(step) || step < 1) throw new Error(`“${piece}” has a bad step.`);
    const base = stepSplit[0];
    let start = range[0];
    let end = range[1];
    if (base !== "*") {
      const bounds = base.split("-");
      if (bounds.length > 2) throw new Error(`“${piece}” has a bad range.`);
      start = token(bounds[0], range);
      end = bounds.length === 2 ? token(bounds[1], range) : (stepSplit.length === 2 ? range[1] : start);
      if (start > end) throw new Error(`“${piece}” runs backwards.`);
    }
    for (let value = start; value <= end; value += step) values.add(value);
  }
  if (values.size === 0) throw new Error(`“${part}” matches nothing.`);
  return values;
}

function token(value: string, range: readonly [number, number]): number {
  const named = MONTHS[value.toLowerCase()] ?? DAYS[value.toLowerCase()];
  const number = named ?? Number(value);
  if (!Number.isInteger(number) || number < range[0] || number > range[1]) {
    throw new Error(`“${value}” is outside ${range[0]}–${range[1]}.`);
  }
  return number;
}

function describeField(part: string, name: string, index: number, values: Set<number>): string {
  if (part === "*") return `every ${name}`;
  if (/^\*\/\d+$/.test(part)) return `every ${part.slice(2)} ${unit(name)}`;
  const list = [...values].sort((a, b) => a - b);
  if (name === "day of the week") return `${name} ${list.map(weekday).join(", ")}`;
  if (name === "month") return `${name} ${list.map(monthName).join(", ")}`;
  if (list.length > 8) return `${name} at ${list.length} values`;
  return `${name} ${list.join(", ")}`;
}

function unit(name: string): string {
  if (name === "minute") return "minutes";
  if (name === "second") return "seconds";
  if (name === "hour") return "hours";
  return name;
}

function weekday(value: number): string {
  return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][value] ?? String(value);
}

function monthName(value: number): string {
  return ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][value] ?? String(value);
}

function sentence(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1) + ".";
}

function nextRuns(sets: Set<number>[], from: Date, count: number, domRestricted: boolean, dowRestricted: boolean): string[] {
  const found: string[] = [];
  const cursor = new Date(from.getTime());
  cursor.setUTCMilliseconds(0);
  cursor.setUTCSeconds(cursor.getUTCSeconds() + 1);
  const limit = from.getTime() + 370 * 24 * 60 * 60 * 1000;
  while (found.length < count && cursor.getTime() < limit) {
    if (!sets[0].has(cursor.getUTCSeconds())) {
      cursor.setUTCSeconds(cursor.getUTCSeconds() + 1);
      continue;
    }
    if (!sets[1].has(cursor.getUTCMinutes()) || !sets[2].has(cursor.getUTCHours()) || !sets[4].has(cursor.getUTCMonth() + 1)) {
      cursor.setUTCSeconds(60);
      continue;
    }
    const dom = sets[3].has(cursor.getUTCDate());
    const dow = sets[5].has(cursor.getUTCDay());
    const dayOk = domRestricted && dowRestricted ? dom || dow : dom && dow;
    if (!dayOk) {
      cursor.setUTCSeconds(60);
      continue;
    }
    found.push(cursor.toISOString().replace(".000Z", "Z"));
    cursor.setUTCSeconds(cursor.getUTCSeconds() + 1);
  }
  return found;
}
