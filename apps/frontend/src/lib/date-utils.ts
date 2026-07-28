import { format, parse } from "date-fns";
import { TZDate } from "@date-fns/tz";

export const TIMEZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;

export function parseDate(input: string): Date {
  return new TZDate(input, TIMEZONE);
}

export function today(): string {
  return format(new TZDate(new Date(), TIMEZONE), "yyyy-MM-dd");
}

export function formatDate(date: Date, formatStr: string): string {
  return format(date, formatStr);
}

export function formatCurrencyInput(value?: number | null): string {
  if (value === undefined || value === null) return "";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function parseCurrencyInput(raw: string): number {
  const digits = raw.replace(/[^\d,]/g, "").replace(",", ".");
  return Number(digits) || 0;
}
