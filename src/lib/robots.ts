export interface RobotsResult {
  allowed: boolean;
  group: string;
  rule: string;
  reason: string;
  crawlDelay: string;
}

interface Rule {
  allow: boolean;
  path: string;
}

interface Group {
  agents: string[];
  rules: Rule[];
  crawlDelay: string;
}

/**
 * A practical robots.txt check, close to RFC 9309.
 * The longest matching user-agent group wins. Inside it, the longest path wins.
 * If Allow and Disallow tie on length, Allow wins. `*` and `$` are wildcards.
 */
export function testRobots(robotsTxt: string, urlText: string, userAgent: string): RobotsResult {
  const agent = userAgent.trim() || "*";
  let url: URL;
  try {
    url = new URL(urlText.trim());
  } catch {
    throw new Error("Enter a full URL, including https://.");
  }
  const path = `${url.pathname}${url.search}` || "/";
  const groups = parseRobots(robotsTxt);
  const group = pickGroup(groups, agent);
  if (!group) {
    return { allowed: true, group: "(none)", rule: "(no rules)", reason: "This file has no rules, so the URL is allowed.", crawlDelay: "" };
  }
  const crawlDelay = group.crawlDelay;
  let winner: { rule: Rule; length: number } | null = null;
  for (const rule of group.rules) {
    const length = matchLength(rule.path, path);
    if (length === null) continue;
    if (!winner || length > winner.length || (length === winner.length && rule.allow && !winner.rule.allow)) {
      winner = { rule, length };
    }
  }
  const label = group.agents.join(", ");
  if (!winner) {
    return {
      allowed: true,
      group: label,
      rule: "(no matching path)",
      reason: `The group for “${label}” has no path rule for this URL, so it is allowed.`,
      crawlDelay,
    };
  }
  const shown = `${winner.rule.allow ? "Allow" : "Disallow"}: ${winner.rule.path || "(empty)"}`;
  if (winner.rule.allow || winner.rule.path === "") {
    return {
      allowed: true,
      group: label,
      rule: shown,
      reason: winner.rule.path === "" && !winner.rule.allow
        ? "An empty Disallow means nothing is blocked."
        : `Matched ${shown}.`,
      crawlDelay,
    };
  }
  return { allowed: false, group: label, rule: shown, reason: `Matched ${shown}.`, crawlDelay };
}

function parseRobots(source: string): Group[] {
  const groups: Group[] = [];
  let current: Group | null = null;
  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const splitAt = line.indexOf(":");
    if (splitAt === -1) continue;
    const key = line.slice(0, splitAt).trim().toLowerCase();
    const value = line.slice(splitAt + 1).trim();
    if (key === "user-agent") {
      if (!current || current.rules.length > 0 || current.crawlDelay) {
        current = { agents: [], rules: [], crawlDelay: "" };
        groups.push(current);
      }
      current.agents.push(value);
      continue;
    }
    if (!current) continue;
    if (key === "allow") current.rules.push({ allow: true, path: value });
    if (key === "disallow") current.rules.push({ allow: false, path: value });
    if (key === "crawl-delay") current.crawlDelay = value;
  }
  return groups.filter((group) => group.agents.length > 0);
}

function pickGroup(groups: Group[], userAgent: string): Group | null {
  const agent = userAgent.toLowerCase();
  let best: Group | null = null;
  let bestLength = -1;
  let star: Group | null = null;
  for (const group of groups) {
    for (const name of group.agents) {
      const token = name.trim().toLowerCase();
      if (token === "*") {
        star ??= group;
        continue;
      }
      if (token && agent.startsWith(token) && token.length > bestLength) {
        best = group;
        bestLength = token.length;
      }
    }
  }
  return best ?? star;
}

function matchLength(pattern: string, path: string): number | null {
  if (pattern === "") return 0;
  const end = pattern.endsWith("$");
  const body = end ? pattern.slice(0, -1) : pattern;
  const parts = body.split("*");
  let from = 0;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part === "") continue;
    const found = path.indexOf(part, from);
    if (found === -1) return null;
    if (i === 0 && !body.startsWith("*") && found !== 0) return null;
    from = found + part.length;
  }
  if (end && from !== path.length && !body.endsWith("*")) return null;
  if (end && body.endsWith("*") && from > path.length) return null;
  return pattern.length;
}
