// Recovered external module 702b (compatibility shim, no chunk definition available).
// Evidence: referenced as a webpack module id by recovered chunk code, but docs/analysis/module-destinations.json
// records sourceMeta.chunk = "external"; none of the 149 chunks under frontend/analysis/deobf define it, and the
// entry bundles it lives in (static/js/app.d566ded2.js, static/js/vendor.95dcf79f.js per 原项目/views/index.html)
// are absent from 原项目/static/js. Kept because utils/modules/447a.js (static import module_11) imports it statically; deleting it breaks the build.
export const moduleId = "702b";
export function noop() { return undefined; }
export default { moduleId, noop };
