import type { Directive, DirectiveBinding, VNode } from "vue";

type RefFn = (value: unknown, vnode?: VNode) => unknown;

function resolveTarget(el: HTMLElement, vnode: VNode): unknown {
  // 兼容 Vue 2 ant-design-vue 的 v-ant-ref：优先回传组件实例，其次回传 DOM 元素。
  return (vnode as unknown as { component?: unknown }).component || el;
}

function applyRef(el: HTMLElement, binding: DirectiveBinding, vnode: VNode): void {
  const value = binding.value;
  if (typeof value === "function") {
    (value as RefFn)(resolveTarget(el, vnode), vnode);
  }
}

/**
 * 兼容旧模板中的 `v-ant-ref="function(value){ ... }"` 写法。
 * 旧项目 Vue 2 + ant-design-vue 1.x 内置该指令，Vue 3 迁移后模板仍有残留使用。
 */
export const antRefDirective: Directive = {
  mounted(el, binding, vnode) {
    applyRef(el, binding, vnode);
  },
  updated(el, binding, vnode) {
    if (binding.value !== binding.oldValue) {
      applyRef(el, binding, vnode);
    }
  }
};
