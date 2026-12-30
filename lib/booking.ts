/** Booking details carried between pages in the URL (?location=&start=&end=). */
export type BookingQuery = { location?: string; start?: string; end?: string };

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isISODate(value?: string | null): value is string {
  return !!value && ISO_DATE.test(value) && !Number.isNaN(Date.parse(value));
}

/** Whole days between two YYYY-MM-DD dates; 0 when either is missing or the range is invalid. */
export function rentalDays(start?: string | null, end?: string | null): number {
  if (!isISODate(start) || !isISODate(end)) return 0;
  const days = Math.round((Date.parse(end) - Date.parse(start)) / 86_400_000);
  return days > 0 ? days : 0;
}

const dayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
export function formatDay(iso: string) {
  return dayFormat.format(new Date(`${iso}T00:00:00Z`));
}

const moneyFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export function money(amount: number) {
  return moneyFormat.format(amount);
}

/** "?location=…&start=…&end=…" with empty values left out ("" when nothing is set). */
export function toQuery(query: BookingQuery & { type?: string }) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value) params.set(key, value);
  const string = params.toString();
  return string ? `?${string}` : "";
}
