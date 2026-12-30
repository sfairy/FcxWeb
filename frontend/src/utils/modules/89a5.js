// External webpack module 89a5 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 6 source files (e.g. api/services/4b3f.js, components/common/PageView.vue, views/application/index.vue); deleting it breaks the build.
export function d(menu) {
  try { localStorage.setItem("Menu", JSON.stringify(menu || [])); } catch (_) {}
  return menu;
}
export function b(menu) {
  try { const raw = localStorage.getItem("Menu"); if (raw) return JSON.parse(raw); } catch (_) {}
  return menu || [];
}
export default { b, d };
