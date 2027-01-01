// 日期时间与时区格式化工具（基于 moment-timezone 的真实实现，按当前/指定时区格式化）。
import type { DynamicValue } from "@/types/dynamic";
import moment from "moment-timezone";
function getCurrentTimezone() {
  try {
    return moment.tz.guess() || Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai";
  } catch (_: DynamicValue) {
    return "Asia/Shanghai";
  }
}
export { getCurrentTimezone };
function formatDateTime(fieldValue?: DynamicValue, fmt?: DynamicValue, tz?: DynamicValue) {
  const parsedMoment: DynamicValue = moment(fieldValue);
  if (!parsedMoment.isValid()) return "";
  const targetTimezone: DynamicValue = tz || getCurrentTimezone();
  return (parsedMoment.tz ? parsedMoment.tz(targetTimezone) : parsedMoment).format(fmt || "YYYY-MM-DD HH:mm:ss");
}
export { formatDateTime };
function parseDateTimeInTimezone(fieldValueSecondary?: DynamicValue) {
  return moment.tz(fieldValueSecondary, getCurrentTimezone());
}
export { parseDateTimeInTimezone };
function getCurrentTimezoneMoment(_time?: DynamicValue, _locale?: DynamicValue, _a3?: DynamicValue, _a4?: DynamicValue, _a5?: DynamicValue, _a6?: DynamicValue, _a7?: DynamicValue, _a8?: DynamicValue) {
  return moment.tz(getCurrentTimezone());
}
export { getCurrentTimezoneMoment };
function formatDateTimeLocalized(fieldValueTertiary?: DynamicValue, fmt?: DynamicValue) {
  return formatDateTime(fieldValueTertiary, fmt, getCurrentTimezone());
}
export { formatDateTimeLocalized };
export default {
  getCurrentTimezone,
  formatDateTime,
  parseDateTimeInTimezone,
  getCurrentTimezoneMoment,
  formatDateTimeLocalized
};