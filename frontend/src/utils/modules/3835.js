// External webpack module 3835 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 16 source files (e.g. api/services/a069.js, components/report/ReportQueryControls.vue, utils/modules/18df.js); deleting it breaks the build.
import _slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
export function a(value, count) { return _slicedToArray(value, count); }
export default a;
