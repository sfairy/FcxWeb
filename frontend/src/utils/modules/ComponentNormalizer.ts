// any-boundary: restored decompiled module surface
// Vue 2 component options normalizer recovered from original webpack module 2877.
export function normalizeComponent(componentOptions?: any, render?: any, staticRenderFns?: any, functionalTemplate?: any, injectStyles?: any, scopeId?: any, ..._extraArgs: any[]) {
  const options: any = componentOptions || {};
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
export default normalizeComponent;
