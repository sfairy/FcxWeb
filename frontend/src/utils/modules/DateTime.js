// 日期时间与时区格式化工具（基于 moment-timezone 的真实实现，按当前/指定时区格式化）。
import moment from "moment-timezone";
function getCurrentTimezone() {
  try {
    return moment.tz.guess() || Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai";
  } catch (_) {
    return "Asia/Shanghai";
  }
}
export { getCurrentTimezone };
function formatDateTime(fieldValue, fmt, tz) {
  const parsedMoment = moment(fieldValue);
  if (!parsedMoment.isValid()) return "";
  const targetTimezone = tz || getCurrentTimezone();
  return (parsedMoment.tz ? parsedMoment.tz(targetTimezone) : parsedMoment).format(fmt || "YYYY-MM-DD HH:mm:ss");
}
export { formatDateTime };
function parseDateTimeInTimezone(fieldValueSecondary) {
  return moment.tz(fieldValueSecondary, getCurrentTimezone());
}
export { parseDateTimeInTimezone };
function getCurrentTimezoneMoment() {
  return moment.tz(getCurrentTimezone());
}
export { getCurrentTimezoneMoment };
function formatDateTimeLocalized(fieldValueTertiary, fmt) {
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