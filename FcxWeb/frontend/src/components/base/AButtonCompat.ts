import { h, defineComponent, type VNode } from "vue";
import { Button } from "ant-design-vue";
import AppIcon from "./AppIcon.vue";

/**
 * Compatibility wrapper for Ant Design Vue buttons where legacy templates pass
 * icon names as strings (e.g. icon="plus"). Antdv v4 expects a VNode, so map
 * string icons through AppIcon to keep the rendered DOM icon-only.
 */
export default defineComponent({
  name: "AButtonCompat",
  inheritAttrs: false,
  setup(_props?: DynamicValue, { slots, attrs }: DynamicValue = {}) {
    return () => {
      const { icon, ...rest } = attrs as Record<string, unknown>;
      const nextSlots: Record<string, unknown> = { ...slots };
      if (typeof icon === "string" && icon.trim()) {
        nextSlots.icon = () => h(AppIcon, { name: icon });
      } else if (icon && typeof icon === "object") {
        nextSlots.icon = () => icon as VNode;
      }
      return h(Button, rest, nextSlots as Record<string, () => unknown>);
    };
  }
});
