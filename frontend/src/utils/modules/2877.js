// External webpack module 2877 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 197 source files (e.g. api/services/4b3f.js, api/services/dc3d.js, components/common/AmisEditor.vue); deleting it breaks the build.
export function a(componentOptions, render, staticRenderFns, functionalTemplate, injectStyles, scopeId) {
  const options = componentOptions || {};
  if (render) options.render = render;
  if (staticRenderFns && staticRenderFns.length) options.staticRenderFns = staticRenderFns;
  if (scopeId) options._scopeId = scopeId;
  if (!Object.prototype.hasOwnProperty.call(options, 'exports')) {
    Object.defineProperty(options, 'exports', {
      value: options,
      enumerable: false,
      configurable: true,
      writable: true
    });
  }
  return options;
}
export default a;
