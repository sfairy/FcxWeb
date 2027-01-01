import { describe, expect, it } from "vitest";
import { dayjs, dayjsValue, fromDayjs, toDayjs } from "@/utils/date/dayjsCompat";

describe("dayjsCompat", () => {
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
});
