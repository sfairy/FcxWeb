import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

export type DateInput = string | number | Date | Dayjs | null | undefined;

export function toDayjs(value: DateInput, format?: string): Dayjs | null {
  if (value === null || value === undefined || value === "") return null;
  if (dayjs.isDayjs(value)) return value;
  if (format) {
    const parsed = dayjs(value as string | number | Date, format);
    return parsed.isValid() ? parsed : null;
  }
  const result = dayjs(value as string | number | Date);
  return result.isValid() ? result : null;
}

export function fromDayjs(value: DateInput, format?: string): string {
  const parsed = toDayjs(value);
  if (!parsed) return "";
  return format ? parsed.format(format) : parsed.toISOString();
}

export function dayjsValue<T extends Record<string, unknown>>(values: T): T {
  const out: Record<string, unknown> = { ...values };
  Object.keys(out).forEach((key) => {
    const current = out[key];
    if (current !== null && current !== undefined && (typeof current === "string" || current instanceof Date || typeof current === "number")) {
      const parsed = toDayjs(current as DateInput);
      if (parsed && /^\d{4}-\d{2}-\d{2}/.test(String(current))) {
        out[key] = parsed;
      }
    }
  });
  return out as T;
}

export { dayjs };
export default dayjs;
