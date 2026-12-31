// Vue 2 component options normalizer recovered from original webpack module 2877.
export function normalizeComponent(componentOptions, render, staticRenderFns, functionalTemplate, injectStyles, scopeId) {
  const options = componentOptions || {};
  if (render) options.render = render;
  if (staticRenderFns && staticRenderFns.length) options.staticRenderFns = staticRenderFns;
  if (scopeId) options._scopeId = scopeId;
  if (!Object.prototype.hasOwnProperty.call(options, "exports")) {
    Object.defineProperty(options, "exports", {
      value: options,
      enumerable: false,
      configurable: true,
      writable: true
    });
  }
  return options;
}

export const a = normalizeComponent;
export default normalizeComponent;
