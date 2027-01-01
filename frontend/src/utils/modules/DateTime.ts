// any-boundary: restored decompiled module surface
// 日期时间与时区格式化工具（基于 moment-timezone 的真实实现，按当前/指定时区格式化）。
import moment from "moment-timezone";
function getCurrentTimezone() {
  try {
    return moment.tz.guess() || Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai";
  } catch (_: any) {
    return "Asia/Shanghai";
  }
}
export { getCurrentTimezone };
function formatDateTime(fieldValue?: any, fmt?: any, tz?: any) {
  const parsedMoment: any = moment(fieldValue);
  if (!parsedMoment.isValid()) return "";
  const targetTimezone: any = tz || getCurrentTimezone();
  return (parsedMoment.tz ? parsedMoment.tz(targetTimezone) : parsedMoment).format(fmt || "YYYY-MM-DD HH:mm:ss");
}
export { formatDateTime };
function parseDateTimeInTimezone(fieldValueSecondary?: any) {
  return moment.tz(fieldValueSecondary, getCurrentTimezone());
}
export { parseDateTimeInTimezone };
function getCurrentTimezoneMoment(_time?: any, _locale?: any, _a3?: any, _a4?: any, _a5?: any, _a6?: any, _a7?: any, _a8?: any) {
  return moment.tz(getCurrentTimezone());
}
export { getCurrentTimezoneMoment };
function formatDateTimeLocalized(fieldValueTertiary?: any, fmt?: any) {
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