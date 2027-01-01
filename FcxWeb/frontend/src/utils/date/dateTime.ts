import dayjs from "dayjs";
import type { ConfigType, Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);
dayjs.extend(isoWeek);

export type DateInput = string | number | Date | Dayjs | null | undefined;

export { dayjs };
export default dayjs;

/** 当前浏览器/运行时推断的时区，无法推断时回退到 Asia/Shanghai。 */
export function getCurrentTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai";
  } catch {
    return "Asia/Shanghai";
  }
}

/** 把 moment 风格的 `yyyy-MM-dd hh:mm:ss` 模板转换为 Day.js 令牌。 */
function normalizeDatePattern(pattern: string): string {
  return pattern
    .replace(/yyyy/g, "YYYY")
    .replace(/dd/g, "DD")
    .replace(/hh/g, "HH");
}

/** 将任意日期输入解析为 Day.js 对象（无效输入返回 invalid Day.js）。 */
export function toDayjsObject(value?: unknown, format?: string): Dayjs {
  if (dayjs.isDayjs(value)) return value;
  if (format) return dayjs(value as ConfigType, format);
  return dayjs(value as ConfigType);
}

/** 将任意日期输入解析为 Day.js；空值或无效日期返回 null。 */
export function toDayjs(value: DateInput, format?: string): Dayjs | null {
  if (value === null || value === undefined || value === "") return null;
  if (dayjs.isDayjs(value)) return value;
  const parsed: DynamicValue = format ? dayjs(value as ConfigType, format) : dayjs(value as ConfigType);
  return parsed.isValid() ? parsed : null;
}

/** 按模板格式化；空/无效输入返回空字符串。 */
export function fromDayjs(value: DateInput, format?: string): string {
  const parsed: DynamicValue = toDayjs(value);
  if (!parsed) return "";
  return format ? parsed.format(format) : parsed.toISOString();
}

/** 把表单记录中的日期字符串转换为 Day.js 实例，保留普通文本与数字不变。 */
export function dayjsValue<T extends Record<string, unknown>>(values: T): T {
  const out: Record<string, unknown> = { ...values };
  Object.keys(out).forEach((key?: DynamicValue) => {
    const current: DynamicValue = out[key];
    if (
      current !== null &&
      current !== undefined &&
      (typeof current === "string" || current instanceof Date || typeof current === "number")
    ) {
      const parsed: DynamicValue = toDayjs(current as DateInput);
      if (parsed && /^\d{4}-\d{2}-\d{2}/.test(String(current))) {
        out[key] = parsed;
      }
    }
  });
  return out as T;
}

/** 表格/导出单元格的日期时间格式化（本地时区）。 */
export function formatDateTimeValue(fieldValue?: unknown, fmt?: string): string {
  if (fieldValue === undefined || fieldValue === null || fieldValue === "") return "";
  const parsed: DynamicValue = toDayjsObject(fieldValue);
  if (!parsed.isValid()) return String(fieldValue);
  const pattern: DynamicValue = normalizeDatePattern(fmt || "YYYY-MM-DD HH:mm:ss");
  return parsed.format(pattern);
}

/** 按指定时区（默认当前时区）格式化日期时间。 */
export function formatDateTime(fieldValue?: unknown, fmt?: string, tz?: string): string {
  const parsed: DynamicValue = toDayjsObject(fieldValue);
  if (!parsed.isValid()) return "";
  const targetTimezone: DynamicValue = tz || getCurrentTimezone();
  return parsed.tz(targetTimezone).format(fmt || "YYYY-MM-DD HH:mm:ss");
}

/** 按当前时区解析日期时间（用于日期选择器的初始值/比较）。 */
export function parseDateTimeInTimezone(value?: unknown): Dayjs {
  const currentTimezone: DynamicValue = getCurrentTimezone();
  if (value === undefined || value === null || value === "") {
    return dayjs().tz(currentTimezone);
  }
  return dayjs.tz(value as ConfigType, currentTimezone);
}

/** 当前时区下的当前时刻。 */
export function getCurrentTimezoneMoment(): Dayjs {
  return dayjs().tz(getCurrentTimezone());
}

/** 按本地时区格式化日期时间。 */
export function formatDateTimeLocalized(value?: unknown, fmt?: string): string {
  return formatDateTime(value, fmt, getCurrentTimezone());
}
