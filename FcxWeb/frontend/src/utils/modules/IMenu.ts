import { computed, defineComponent, h, type PropType, type VNode } from "vue";
import { Menu, MenuItem, SubMenu } from "ant-design-vue";
import AppIcon from "@/components/base/AppIcon.vue";
import uiRoutes from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
import type { DynamicValue } from "@/types/dynamic";

const menuTitles: Record<string, string> = menuTitlesJson as Record<string, string>;
const PATH_BY_NAME: Record<string, string> = {};
(uiRoutes as DynamicValue[]).forEach((entry?: DynamicValue) => {
  if (entry && typeof entry === "object") PATH_BY_NAME[String(entry.router ?? "")] = String(entry.path ?? "");
});

function resolveTitle(node: DynamicValue): string {
  const name: DynamicValue = String(node?.router || node?.key || node?.name || "");
  return String(node?.title || node?.meta?.title || menuTitles[name] || name);
}

function resolvePath(node: DynamicValue): string {
  const name: DynamicValue = String(node?.router || node?.key || node?.name || "");
  return String(node?.path || PATH_BY_NAME[name] || (name ? "/" + name : ""));
}

function renderNodes(nodes: DynamicValue[]): VNode[] {
  return (nodes || []).map((node?: DynamicValue) => {
    if (!node) return null as unknown as VNode;
    const children: DynamicValue[] = node.children || node.subMenu || [];
    const title: DynamicValue = resolveTitle(node);
    const key: DynamicValue = resolvePath(node) || title;
    const icon: DynamicValue = node.icon ? h(AppIcon, { name: String(node.icon) }) : null;
    if (children.length) {
      return h(
        SubMenu,
        { key },
        {
          title: () => title,
          default: () => renderNodes(children)
        }
      );
    }
    return h(MenuItem, { key }, {
      default: () => [icon, h("span", title)]
    });
  }).filter(Boolean);
}

export const IMenu: DynamicValue = defineComponent({
  name: "IMenu",
  props: {
    theme: { type: String as PropType<"light" | "dark">, default: "light" as const },
    mode: { type: String as PropType<"vertical" | "horizontal" | "inline">, default: "inline" as const },
    options: { type: Array as PropType<DynamicValue[]>, default: () => [] },
    menuData: { type: Array as PropType<DynamicValue[]>, default: () => [] },
    openKeys: { type: Array as PropType<string[]>, default: () => [] },
    selectedKeys: { type: Array as PropType<string[]>, default: () => [] },
    collapsed: { type: Boolean, default: false }
  },
  emits: ["select", "menuSelect"],
  setup(props?: DynamicValue, { emit }: DynamicValue = { emit: () => undefined }) {
    const items: DynamicValue = computed(() => (props.options && props.options.length ? props.options : props.menuData) || []);
    function onMenuEvent(detail: DynamicValue) {
      emit("select", detail);
      emit("menuSelect", detail);
    }
    return () =>
      h(
        Menu,
        {
          class: "i-menu",
          theme: props.theme,
          mode: props.mode,
          inlineCollapsed: props.collapsed,
          openKeys: props.openKeys && props.openKeys.length ? props.openKeys : undefined,
          selectedKeys: props.selectedKeys,
          onSelect: onMenuEvent,
          onClick: onMenuEvent
        },
        { default: () => renderNodes(items.value) }
      );
  }
});

export default IMenu;
