// Vue 2 component options normalizer recovered from original webpack module 2877.
import type { DynamicValue } from "@/types/dynamic";
export function normalizeComponent(componentOptions?: DynamicValue, render?: DynamicValue, staticRenderFns?: DynamicValue, functionalTemplate?: DynamicValue, injectStyles?: DynamicValue, scopeId?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  const options: DynamicValue = componentOptions || {};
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