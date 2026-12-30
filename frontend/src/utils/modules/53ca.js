// External webpack module 53ca (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 39 source files (e.g. api/services/a069.js, components/common/FlowHelp.vue, components/common/IEC104ModelNodeID.vue); deleting it breaks the build.
import _typeof from "@babel/runtime/helpers/esm/typeof";
export function a(value) { return _typeof(value); }
export default a;
