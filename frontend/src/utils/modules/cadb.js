// Recovered external module cadb (mapped from original bundle evidence).
import moment from "moment-timezone";
export function e() {
  try { return moment.tz.guess() || Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai"; }
  catch (_) { return "Asia/Shanghai"; }
}
export function a(value, fmt, tz) {
  const m = moment(value);
  if (!m.isValid()) return "";
  const z = tz || e();
  return (m.tz ? m.tz(z) : m).format(fmt || "YYYY-MM-DD HH:mm:ss");
}
export function b(value) {
  return moment.tz(value, e());
}
export function c() {
  return moment.tz(e());
}
export function f(value, fmt) { return a(value, fmt, e()); }
export default { e, a, b, c, f };
