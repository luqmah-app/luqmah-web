import { describe, expect, it } from "vitest";
import { formatDate, parseUtc, timeAgo } from "./time";

const NOW = Date.parse("2026-11-17T12:00:00Z");

describe("timeAgo", () => {
  it.each([
    ["2026-11-17T11:59:30Z", "Just now"],
    ["2026-11-17T10:00:00Z", "2 hours ago"],
    ["2026-11-16T10:00:00Z", "Yesterday"],
    ["2026-11-14T12:00:00Z", "3 days ago"],
    ["2026-10-10T12:00:00Z", "Last month"],
    // Backend LocalDateTime: no offset, means UTC.
    ["2026-11-17T10:00:00", "2 hours ago"],
    ["2026-11-17T10:00:00.123456", "2 hours ago"],
  ])("formats %s as %s", (iso, text) => {
    expect(timeAgo(iso, NOW)).toBe(text);
  });
});

describe("parseUtc", () => {
  it("reads a zone-less string as UTC", () => {
    expect(parseUtc("2026-11-17T10:00:00").toISOString()).toBe("2026-11-17T10:00:00.000Z");
  });

  it("keeps an explicit offset", () => {
    expect(parseUtc("2026-11-17T10:00:00+02:00").toISOString()).toBe("2026-11-17T08:00:00.000Z");
    expect(parseUtc("2026-11-17T10:00:00Z").toISOString()).toBe("2026-11-17T10:00:00.000Z");
  });
});

describe("formatDate", () => {
  it("uses the UTC date of a zone-less string", () => {
    expect(formatDate("2026-02-03T23:30:00")).toBe("Feb 3, 2026");
  });
});
