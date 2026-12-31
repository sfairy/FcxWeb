// IMenu component recovered from original webpack module 301a.
// Consumes the menu tree from the permission/setting store and renders ant-design-vue menu items.
import uiRoutes from "@/config/ui-routes.json";
import menuTitles from "@/config/menu-titles.json";

const PATH_BY_NAME = {};
uiRoutes.forEach((p) => {
  PATH_BY_NAME[p.router] = p.path;
});

function resolveTitle(node) {
  const name = node.router || node.key || node.name || "";
  return node.title || node.meta && node.meta.title || menuTitles[name] || name;
}

const IMenu = {
  name: "IMenu",
  props: {
    theme: { type: String, default: "light" },
    mode: { type: String, default: "inline" },
    options: { type: Array, default: () => [] },
    menuData: { type: Array, default: () => [] },
    openKeys: { type: Array, default: () => [] },
    selectedKeys: { type: Array, default: () => [] },
    collapsed: { type: Boolean, default: false }
  },
  computed: {
    items() {
      const source = this.options && this.options.length ? this.options : this.menuData;
      return source || [];
    }
  },
  methods: {
    resolvePath(node) {
      const name = node.router || node.key || node.name || "";
      return node.path || PATH_BY_NAME[name] || (name ? "/" + name : "");
    },
    renderNodes(h, items) {
      return (items || []).map((item) => {
        if (!item) return null;
        const children = item.children || item.subMenu || [];
        const name = item.router || item.key || item.name || "";
        const path = this.resolvePath(item);
        const title = resolveTitle(item);
        const key = path || name || title;
        if (children && children.length) {
          return h(
            "a-sub-menu",
            { key, props: { title: title } },
            [
              h("span", { slot: "title" }, [
                item.icon ? h("a-icon", { props: { type: item.icon } }) : null,
                h("span", [title])
              ]),
              ...this.renderNodes(h, children)
            ]
          );
        }
        return h("a-menu-item", { key }, [
          item.icon ? h("a-icon", { props: { type: item.icon } }) : null,
          h("span", [title])
        ]);
      });
    }
  },
  render(h) {
    return h(
      "a-menu",
      {
        class: "i-menu",
        props: {
          theme: this.theme,
          mode: this.mode,
          inlineCollapsed: this.collapsed,
          openKeys: this.openKeys && this.openKeys.length ? this.openKeys : undefined,
          selectedKeys: this.selectedKeys
        },
        on: {
          select: (info) => {
            this.$emit("select", info);
            this.$emit("menuSelect", info);
          },
          ...this.$listeners
        }
      },
      this.renderNodes(h, this.items)
    );
  }
};

export { IMenu };
export default IMenu;
