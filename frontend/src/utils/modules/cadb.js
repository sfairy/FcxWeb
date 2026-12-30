// External webpack module cadb (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 9 source files (e.g. components/device/diyDataHistory__chunk_20b54bf8.vue, utils/modules/7278.js, views/alarmHistory/index.vue); deleting it breaks the build.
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
