// any-boundary: restored decompiled module surface
// External webpack module 9612 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// docs/analysis/chunks/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 1 source files (e.g. views/snmpDetail/index.vue); deleting it breaks the build.
import { v4 as uuid } from "uuid";
function generateUuid() {
  return uuid();
}
export { generateUuid };
export default generateUuid;