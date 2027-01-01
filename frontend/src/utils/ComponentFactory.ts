// any-boundary: generic wrapper around Vue 2.7 defineComponent for decompiled Options API components
import { defineComponent } from "vue";

// Wrapper for decompiled Options API components whose `this` members are populated at runtime.
export function defineLooseComponent<T extends Record<string, any>>(options?: T & ThisType<any>): any {
  return defineComponent(options as any) as any;
}
