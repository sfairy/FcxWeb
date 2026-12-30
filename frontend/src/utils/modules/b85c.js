// External webpack module b85c (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 14 source files (e.g. api/services/4b3f.js, components/common/ProjectLayout.vue, constants/modules/028b.js); deleting it breaks the build.
import _createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
export function a(value, allowArrayLike) { return _createForOfIteratorHelper(value, allowArrayLike); }
export default a;
