// any-boundary: restored decompiled module surface
// IMenu component recovered from original webpack module 301a.
// Consumes the menu tree from the permission/setting store and renders ant-design-vue menu items.
import uiRoutes from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
const menuTitles: Record<string, string> = menuTitlesJson as Record<string, string>;
const PATH_BY_NAME: any = {};
uiRoutes.forEach((menuPathEntry?: any) => {
  PATH_BY_NAME[menuPathEntry.router] = menuPathEntry.path;
});
function resolveTitle(node?: any) {
  const entityName: any = node.router || node.key || node.name || "";
  return node.title || node.meta && node.meta.title || menuTitles[entityName] || entityName;
}
const IMenu: any = {
  name: "IMenu",
  props: {
    theme: {
      type: String,
      default: "light"
    },
    mode: {
      type: String,
      default: "inline"
    },
    options: {
      type: Array,
      default: () => []
    },
    menuData: {
      type: Array,
      default: () => []
    },
    openKeys: {
      type: Array,
      default: () => []
    },
    selectedKeys: {
      type: Array,
      default: () => []
    },
    collapsed: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    items(this: any) {
      const source: any = this.options && this.options.length ? this.options : this.menuData;
      return source || [];
    }
  },
  methods: {
    resolvePath(node?: any) {
      const entityNameSecondary: any = node.router || node.key || node.name || "";
      return node.path || PATH_BY_NAME[entityNameSecondary] || (entityNameSecondary ? "/" + entityNameSecondary : "");
    },
    renderNodes(this: any, createElement?: any, entryItems?: any) {
      return (entryItems || []).map((entryItem?: any) => {
        if (!entryItem) return null;
        const children: any = entryItem.children || entryItem.subMenu || [];
        const entityNameTertiary: any = entryItem.router || entryItem.key || entryItem.name || "";
        const path: any = this.resolvePath(entryItem);
        const title: any = resolveTitle(entryItem);
        const entryKey: any = path || entityNameTertiary || title;
        if (children && children.length) {
          return createElement("a-sub-menu", {
            key: entryKey,
            props: {
              title: title
            }
          }, [createElement("span", {
            slot: "title"
          }, [entryItem.icon ? createElement("a-icon", {
            props: {
              type: entryItem.icon
            }
          }) : null, createElement("span", [title])]), ...this.renderNodes(createElement, children)]);
        }
        return createElement("a-menu-item", {
          key: entryKey
        }, [entryItem.icon ? createElement("a-icon", {
          props: {
            type: entryItem.icon
          }
        }) : null, createElement("span", [title])]);
      });
    }
  },
  render(this: any, createElementSecondary?: any) {
    return createElementSecondary("a-menu", {
      class: "i-menu",
      props: {
        theme: this.theme,
        mode: this.mode,
        inlineCollapsed: this.collapsed,
        openKeys: this.openKeys && this.openKeys.length ? this.openKeys : undefined,
        selectedKeys: this.selectedKeys
      },
      on: {
        select: (detailInfo?: any) => {
          this.$emit("select", detailInfo);
          this.$emit("menuSelect", detailInfo);
        },
        ...this.$listeners
      }
    }, this.renderNodes(createElementSecondary, this.items));
  }
};
export { IMenu };
export default IMenu;
