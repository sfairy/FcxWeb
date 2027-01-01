import { defineComponent, h, onMounted, ref, type Component } from "vue";
import type { DynamicValue } from "@/types/dynamic";
let loadingPromise: Promise<DynamicValue> | null = null;
function loadPlayerComponent(): Promise<DynamicValue> {
  if (typeof window === "undefined") return Promise.resolve(null);
  const resolveComponent: DynamicValue = () => {
    const mod: DynamicValue = window.LivePlayer;
    return mod && (mod.default || mod);
  };
  if (window.LivePlayer) return Promise.resolve(resolveComponent());
  if (!loadingPromise) {
    loadingPromise = new Promise((resolve?: DynamicValue, reject?: DynamicValue) => {
      const existing: DynamicValue = document.querySelector('script[src*="player-component.min.js"]');
      const done: DynamicValue = () => resolve(resolveComponent());
      if (existing) {
        if (existing.dataset.loaded === "1") return done();
        existing.addEventListener("load", () => {
          existing.dataset.loaded = "1";
          done();
        });
        existing.addEventListener("error", () => reject(new Error("Failed to load LivePlayer SDK")));
        return;
      }
      const script: DynamicValue = document.createElement("script");
      script.src = "/static/player/player-component.min.js";
      script.async = false;
      script.onload = () => {
        script.dataset.loaded = "1";
        done();
      };
      script.onerror = () => {
        loadingPromise = null;
        reject(new Error("Failed to load LivePlayer SDK"));
      };
      document.head.appendChild(script);
    });
  }
  return loadingPromise;
}
export const EasyPlayer = defineComponent({
  name: "LivePlayer",
  inheritAttrs: false,
  setup(_props, { attrs, slots }) {
    const resolved = ref<Component | null>(null);
    onMounted(() => {
      loadPlayerComponent().then((component: DynamicValue) => {
        if (component) resolved.value = component as Component;
      }).catch(() => {});
    });
    return () => {
      if (resolved.value) return h(resolved.value, attrs, slots);
      return h("div", { class: "live-player live-player--loading" });
    };
  }
});
export const LivePlayer = EasyPlayer;
export default EasyPlayer;
