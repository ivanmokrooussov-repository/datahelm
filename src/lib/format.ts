import type { FreeTier, OpenSource } from "./types.ts";

export const FREE_LABEL: Record<FreeTier, string> = {
  yes: "Free plan",
  trial_only: "Trial only",
  no: "No free plan found",
  unknown: "Unknown",
};

export const OSS_LABEL: Record<OpenSource, string> = {
  yes: "Yes, source is published",
  not_stated: "Not stated",
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function longDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return iso;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

export function sourceLabel(url: string): string {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/$/, "");
    return `${parsed.host}${path}`;
  } catch {
    return url;
  }
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "unknown";
  if (seconds < 60) return `${trimNumber(seconds)} seconds`;
  const minutes = seconds / 60;
  if (minutes < 60) return `${trimNumber(minutes)} minutes`;
  const hours = minutes / 60;
  if (hours < 48) return `${trimNumber(hours)} hours`;
  return `${trimNumber(hours / 24)} days`;
}

export function trimNumber(value: number): string {
  if (!Number.isFinite(value)) return "—";
  const rounded = Math.round(value * 100) / 100;
  return String(rounded);
}

export function formatMoney(amount: number): string {
  if (!Number.isFinite(amount)) return "—";
  return trimNumber(Math.round(amount * 10000) / 10000);
}
