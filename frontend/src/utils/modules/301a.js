// Recovered external module 301a (mapped from original bundle evidence).
const IMenu = {
  name: "IMenu",
  props: {
    theme: { type: String, default: "light" },
    mode: { type: String, default: "inline" },
    menuData: { type: Array, default: () => [] },
    openKeys: { type: Array, default: () => [] },
    selectedKeys: { type: Array, default: () => [] },
    collapsed: { type: Boolean, default: false }
  },
  render(h) {
    const renderNodes = (items) => (items || []).map((item) => {
      if (!item) return null;
      const children = item.children || item.subMenu || [];
      const title = item.title || item.name || item.router || "";
      if (children && children.length) {
        return h("a-sub-menu", { key: item.key || item.fullPath || item.path || title }, [
          h("span", { slot: "title" }, [h("a-icon", { props: { type: item.icon || "appstore" } }), h("span", title)]),
          ...renderNodes(children)
        ]);
      }
      return h("a-menu-item", { key: item.key || item.fullPath || item.path || title }, [h("span", title)]);
    });
    return h("a-menu", {
      props: { theme: this.theme, mode: this.mode, inlineCollapsed: this.collapsed },
      on: this.$listeners
    }, renderNodes(this.menuData));
  }
};
export const a = IMenu;
export default IMenu;
