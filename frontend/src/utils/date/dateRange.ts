import type { Dayjs } from "dayjs";
import { dayjs, getCurrentTimezone, getCurrentTimezoneMoment } from "./dateTime";

const DATE_PATTERN: DynamicValue = "YYYY-MM-DD";
const DATE_TIME_PATTERN: DynamicValue = "YYYY-MM-DD HH:mm:ss";
const LOCAL_STAMP_PATTERN: DynamicValue = "YYYY-MM-DD HH:mm:ss.SSS";
const STRICT_DATE_PATTERN: DynamicValue = /^\d{4}-\d{2}-\d{2}$/;
const STRICT_DATE_TIME_PATTERN: DynamicValue = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;

function parseRangeInput(value?: unknown): Dayjs {
  const timezoneName: DynamicValue = getCurrentTimezone();
  if (dayjs.isDayjs(value)) {
    return dayjs.tz(value.format(LOCAL_STAMP_PATTERN), timezoneName);
  }
  if (value instanceof Date) {
    return dayjs.tz(dayjs(value).format(LOCAL_STAMP_PATTERN), timezoneName);
  }
  if (typeof value === "string" && (STRICT_DATE_PATTERN.test(value) || STRICT_DATE_TIME_PATTERN.test(value))) {
    return dayjs.tz(value, timezoneName);
  }
  if (typeof value === "string") {
    let parsed: DynamicValue = dayjs(value, DATE_TIME_PATTERN, true);
    if (!parsed.isValid()) parsed = dayjs(value, DATE_PATTERN, true);
    if (!parsed.isValid()) return dayjs(value);
    return dayjs.tz(parsed.format(DATE_TIME_PATTERN), timezoneName);
  }
  if (value === undefined || value === null || value === "") return dayjs(undefined);
  return dayjs(value as string | number | Date).tz(timezoneName);
}

function startOfTodayInTimezone(): Dayjs {
  return dayjs().tz(getCurrentTimezone()).startOf("day");
}

/** 以 ISO 周为边界，返回 [周一, 周日] 的 `YYYY-MM-DD` 范围。 */
export function getWeekDateRange(fieldValue?: unknown): string[] {
  const selectedValue: DynamicValue = fieldValue === undefined || fieldValue === null ? startOfTodayInTimezone() : parseRangeInput(fieldValue);
  if (!selectedValue.isValid()) return [];
  return [
    selectedValue.clone().startOf("isoWeek").format(DATE_PATTERN),
    selectedValue.clone().endOf("isoWeek").format(DATE_PATTERN)
  ];
}

/** 返回 [前一天 00:00:00, 当天 23:59:59] 的时间范围（Day.js 实例）。 */
export function getDayDateRange(itemValue?: unknown): Dayjs[] {
  const selectedValue: DynamicValue = itemValue === undefined || itemValue === null ? startOfTodayInTimezone() : parseRangeInput(itemValue);
  if (!selectedValue.isValid()) return [];
  return [
    selectedValue.clone().subtract(1, "day").startOf("day"),
    selectedValue.clone().endOf("day")
  ];
}

/** 把日期选择器的两个值为一组的输入格式化为当前时区的时间字符串范围。 */
export function formatDateRangeWithTimezone(lengthValue?: unknown): string[] {
  if (!Array.isArray(lengthValue) || lengthValue.length !== 2) return [];
  const start: DynamicValue = parseRangeInput(lengthValue[0]);
  const end: DynamicValue = parseRangeInput(lengthValue[1]);
  if (!start.isValid() || !end.isValid()) return [];
  return [start.format(DATE_TIME_PATTERN), end.format(DATE_TIME_PATTERN)];
}

export { getCurrentTimezoneMoment };
