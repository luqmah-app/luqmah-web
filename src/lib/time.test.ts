import { describe, expect, it } from "vitest";
import { timeAgo } from "./time";

const NOW = Date.parse("2026-11-17T12:00:00Z");

describe("timeAgo", () => {
  it.each([
    ["2026-11-17T11:59:30Z", "Just now"],
    ["2026-11-17T10:00:00Z", "2 hours ago"],
    ["2026-11-16T10:00:00Z", "Yesterday"],
    ["2026-11-14T12:00:00Z", "3 days ago"],
    ["2026-10-10T12:00:00Z", "Last month"],
  ])("formats %s as %s", (iso, text) => {
    expect(timeAgo(iso, NOW)).toBe(text);
  });
});
