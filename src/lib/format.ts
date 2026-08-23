import type { Currency, LeakSeverity, LoopGap, StageId } from "./types";

export function money(n: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "GBP" ? "en-GB" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(n);
}

export function hours(n: number) {
  const rounded = Math.round(n * 10) / 10;
  return `${rounded}h`;
}

export function jobNumber(id: string) {
  return id.replace("WI-", "No. ");
}

export function newJobId() {
  const n = Date.now().toString(36).toUpperCase().slice(-5);
  return `WI-${n}`;
}

export function todayIso() {
  return new Date().toISOString();
}

export function prettyDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function severityLabel(s: LeakSeverity) {
  return s === "critical"
    ? "Critical leak"
    : s === "high"
      ? "High leak"
      : s === "medium"
        ? "Medium leak"
        : "Watch";
}

export function loopLabel(g: LoopGap) {
  if (g === "all") return "Loop is broken";
  if (g === "data") return "No data";
  if (g === "insight") return "No insight";
  return "No action";
}

export function stageShort(id: StageId) {
  return id[0]?.toUpperCase() + id.slice(1);
}
