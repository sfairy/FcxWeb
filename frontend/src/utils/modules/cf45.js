// External webpack module cf45 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 25 source files (e.g. components/common/ProjectLayout.vue, components/device/diyDataHistory__chunk_20b54bf8.vue, components/device/diyDataHistory__chunk_a981a9d4.vue); deleting it breaks the build.
import moment from "moment";
export function a(value, fmt) {
  if (value === undefined || value === null || value === "") return "";
  const m = moment(value);
  if (!m.isValid()) return String(value);
  let f = fmt || "YYYY-MM-DD HH:mm:ss";
  f = f.replace(/yyyy/g, "YYYY").replace(/dd/g, "DD").replace(/hh/g, "HH").replace(/mm/g, "mm").replace(/ss/g, "ss");
  return m.format(f);
}
export default a;
