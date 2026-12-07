export const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "utm_name",
  "fbclid",
  "gclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "mc_cid",
  "mc_eid",
  "_ga",
  "_gl",
  "igshid",
  "yclid",
  "twclid",
  "ttclid",
  "li_fat_id",
  "oly_anon_id",
  "oly_enc_id",
  "vero_id",
  "wickedid",
  "_hsenc",
  "_hsmi",
  "mkt_tok",
] as const;

export interface UrlCleanOptions {
  stripTracking: boolean;
  stripAllQuery: boolean;
  stripHash: boolean;
  lowercaseHost: boolean;
  dropTrailingSlash: boolean;
  dedupe: boolean;
  sort: boolean;
  extraParams: string[];
}

export interface UrlCleanResult {
  urls: string[];
  rejected: { line: string; reason: string }[];
  removedParams: number;
}

export function cleanUrlList(input: string, options: UrlCleanOptions): UrlCleanResult {
  const extra = new Set(options.extraParams.map((name) => name.trim().toLowerCase()).filter(Boolean));
  const tracking = new Set<string>(TRACKING_PARAMS);
  const rejected: { line: string; reason: string }[] = [];
  const urls: string[] = [];
  let removedParams = 0;
  const lines = input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  for (const line of lines) {
    let parsed: URL;
    try {
      parsed = new URL(line);
    } catch {
      rejected.push({ line, reason: "Not a full URL. Include https://." });
      continue;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      rejected.push({ line, reason: "Only http and https URLs are kept." });
      continue;
    }
    if (options.lowercaseHost) parsed.hostname = parsed.hostname.toLowerCase();
    if (options.stripHash) parsed.hash = "";
    if (options.stripAllQuery) {
      removedParams += [...parsed.searchParams.keys()].length;
      parsed.search = "";
    } else if (options.stripTracking || extra.size > 0) {
      for (const key of [...parsed.searchParams.keys()]) {
        const lower = key.toLowerCase();
        if ((options.stripTracking && tracking.has(lower)) || extra.has(lower)) {
          parsed.searchParams.delete(key);
          removedParams++;
        }
      }
    }
    if (options.dropTrailingSlash && parsed.pathname.length > 1 && parsed.pathname.endsWith("/")) {
      parsed.pathname = parsed.pathname.replace(/\/+$/, "");
    }
    urls.push(parsed.toString());
  }
  let next = urls;
  if (options.dedupe) next = [...new Set(next)];
  if (options.sort) next = [...next].sort((a, b) => a.localeCompare(b, "en"));
  return { urls: next, rejected, removedParams };
}
