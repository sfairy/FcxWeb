import { defineComponent, h, onMounted, onBeforeUnmount, ref, type Component } from "vue";
import type { DynamicValue } from "@/types/dynamic";
import { ensureLivePlayerAssets } from "@/utils/appLibraries";

export const EasyPlayer = defineComponent({
  name: "LivePlayer",
  inheritAttrs: false,
  setup(_props, { attrs, slots }) {
    const resolved = ref<Component | null>(null);
    let disposed = false;
    onMounted(() => {
      ensureLivePlayerAssets()
        .then(() => {
          if (disposed) return;
          const mod: DynamicValue = window.LivePlayer;
          const component: DynamicValue = mod && (mod.default || mod);
          if (component) resolved.value = component as Component;
        })
        .catch(() => {});
    });
    onBeforeUnmount(() => {
      disposed = true;
    });
    return () => {
      if (resolved.value) return h(resolved.value, attrs, slots);
      return h("div", { class: "live-player live-player--loading" });
    };
  }
});
export const LivePlayer = EasyPlayer;
export default EasyPlayer;
