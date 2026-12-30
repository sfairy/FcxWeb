// External webpack module f7e6 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 2 source files (e.g. components/device/diyDataHistory__chunk_20b54bf8.vue, components/device/diyDataHistory__chunk_a981a9d4.vue); deleting it breaks the build.
export function transformExcelToLucky(file, onSuccess) {
  if (typeof onSuccess === "function") onSuccess({ sheets: [], info: {} });
  return Promise.resolve({ sheets: [], info: {} });
}
export const a = { transformExcelToLucky };
export default a;
