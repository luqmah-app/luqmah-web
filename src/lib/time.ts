const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/**
 * Parses a backend timestamp. The backend sends LocalDateTime strings with no offset, written by a
 * JVM running in UTC, so a string without "Z" or "+hh:mm" is read as UTC, not local time.
 */
export function parseUtc(iso: string): Date {
  // Date-only strings ("2026-02-03") are already UTC in JS.
  const zoned = !iso.includes("T") || /(Z|[+-]\d{2}:?\d{2})$/i.test(iso);
  return new Date(zoned ? iso : `${iso}Z`);
}

/** "2 hours ago", "Yesterday", "3 days ago". */
export function timeAgo(iso: string, now = Date.now()): string {
  const seconds = Math.round((parseUtc(iso).getTime() - now) / 1000);
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) {
      const text = rtf.format(Math.round(seconds / size), unit);
      return text[0].toUpperCase() + text.slice(1);
    }
  }
  return "Just now";
}

/** "Nov 16, 2026, 10:42 AM" in the viewer's time zone. */
export const formatDateTime = (iso: string) =>
  parseUtc(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

/** "Feb 3, 2026". UTC, so a backend timestamp shows the same date everywhere. */
export const formatDate = (iso: string) =>
  parseUtc(iso).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" });
