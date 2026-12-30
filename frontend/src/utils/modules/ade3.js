// External webpack module ade3 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 13 source files (e.g. components/report/CustomReportExternalControls.vue, components/report/ReportQueryControls.vue, components/video/GB28181DeviceManager.vue); deleting it breaks the build.
import _objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
export function a(target) {
  const args = Array.prototype.slice.call(arguments);
  return _objectSpread.apply(null, args);
}
export default a;
