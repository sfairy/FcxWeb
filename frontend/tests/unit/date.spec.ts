import { describe, expect, it } from "vitest";
import {
  dayjs,
  dayjsValue,
  formatDateRangeWithTimezone,
  formatDateTime,
  formatDateTimeValue,
  fromDayjs,
  getCurrentTimezone,
  getDayDateRange,
  getWeekDateRange,
  toDayjs
} from "@/utils/date";

describe("date utilities", () => {
  it("parses valid dates and returns null for empty/invalid input", () => {
    expect(toDayjs("")).toBeNull();
    expect(toDayjs(null)).toBeNull();
    expect(toDayjs("not-a-date")).toBeNull();
    const parsed = toDayjs("2026-01-02 03:04:05", "YYYY-MM-DD HH:mm:ss");
    expect(parsed?.isValid()).toBe(true);
    expect(parsed?.year()).toBe(2026);
    expect(parsed?.month()).toBe(0);
    expect(parsed?.format("YYYY-MM-DD HH:mm:ss")).toBe("2026-01-02 03:04:05");
  });

  it("formats dayjs values and passes through existing Dayjs instances", () => {
    const value = dayjs("2026-05-06T07:08:09");
    expect(toDayjs(value)).toBe(value);
    expect(fromDayjs(value, "YYYY/MM/DD")).toBe("2026/05/06");
    expect(fromDayjs(null)).toBe("");
  });

  it("converts date-like strings in form records without touching plain text", () => {
    const form = dayjsValue({ date: "2026-03-04", text: "hello", count: 3 });
    expect(dayjs.isDayjs(form.date)).toBe(true);
    expect(form.text).toBe("hello");
    expect(form.count).toBe(3);
  });

  it("formats table/export values with moment-style patterns", () => {
    expect(formatDateTimeValue("2026-01-02 03:04:05", "yyyy-MM-dd hh:mm:ss")).toBe("2026-01-02 03:04:05");
    expect(formatDateTimeValue(undefined)).toBe("");
    expect(formatDateTimeValue("not-a-date")).toBe("not-a-date");
  });

  it("formats dates in a requested timezone", () => {
    expect(formatDateTime("2026-01-02T00:00:00Z", "YYYY-MM-DD HH:mm:ss", "Asia/Shanghai")).toBe("2026-01-02 08:00:00");
    expect(formatDateTime("invalid")).toBe("");
    expect(getCurrentTimezone().length).toBeGreaterThan(0);
  });

  it("computes ISO week and day ranges plus formatted ranges", () => {
    expect(getWeekDateRange("2026-01-07")).toEqual(["2026-01-05", "2026-01-11"]);
    const dayRange = getDayDateRange("2026-01-07");
    expect(dayRange).toHaveLength(2);
    expect(dayRange[0].format("YYYY-MM-DD HH:mm:ss")).toBe("2026-01-06 00:00:00");
    expect(dayRange[1].format("YYYY-MM-DD HH:mm:ss")).toBe("2026-01-07 23:59:59");
    expect(formatDateRangeWithTimezone(["2026-01-02", "2026-01-03"])).toEqual([
      "2026-01-02 00:00:00",
      "2026-01-03 00:00:00"
    ]);
    expect(formatDateRangeWithTimezone(null)).toEqual([]);
    expect(getWeekDateRange("bad-date")).toEqual([]);
  });
});
