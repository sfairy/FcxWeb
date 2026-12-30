// Recovered external module 2877 (component normalizer, mapped from original bundle evidence).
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
