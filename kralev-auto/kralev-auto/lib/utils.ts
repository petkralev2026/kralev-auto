import { clsx, type ClassValue } from "clsx";

/** Merge Tailwind class lists conditionally. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

const bgnFormatter = new Intl.NumberFormat("bg-BG", {
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("bg-BG");

export function formatPrice(priceBGN: number) {
  return `${bgnFormatter.format(priceBGN)} лв.`;
}

export function formatMileage(km: number) {
  return `${numberFormatter.format(km)} км`;
}

export function formatNumber(n: number) {
  return numberFormatter.format(n);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("bg-BG", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/** Tailwind class applied to any element that displays odometer-style data. */
export const tabularNums = "tabular-nums [font-variant-numeric:tabular-nums]";
