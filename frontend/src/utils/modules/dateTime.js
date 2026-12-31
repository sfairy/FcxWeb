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
function formatDateTime(value, fmt, tz) {
  const m = moment(value);
  if (!m.isValid()) return "";
  const z = tz || getCurrentTimezone();
  return (m.tz ? m.tz(z) : m).format(fmt || "YYYY-MM-DD HH:mm:ss");
}
export { formatDateTime };
function parseDateTimeInTimezone(value) {
  return moment.tz(value, getCurrentTimezone());
}
export { parseDateTimeInTimezone };
function getCurrentTimezoneMoment() {
  return moment.tz(getCurrentTimezone());
}
export { getCurrentTimezoneMoment };
function formatDateTimeLocalized(value, fmt) {
  return formatDateTime(value, fmt, getCurrentTimezone());
}
export { formatDateTimeLocalized };
export default {
  e: getCurrentTimezone,
  a: formatDateTime,
  b: parseDateTimeInTimezone,
  c: getCurrentTimezoneMoment,
  f: formatDateTimeLocalized
};