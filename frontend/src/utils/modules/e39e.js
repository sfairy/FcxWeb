// External webpack module e39e (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 22 source files (e.g. components/common/IEC104ModelNodeID.vue, views/alarmHistory/index.vue, views/bACnetNodeid/index.vue); deleting it breaks the build.
export function a(rows, filename) {
  return { rows: rows || [], filename: filename || "export.xlsx" };
}
export function b(rows, filename) { return a(rows, filename); }
export default { a, b };
