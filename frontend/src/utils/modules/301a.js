// External webpack module 301a (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 2 source files (e.g. components/common/ProjectLayout.vue, constants/modules/028b.js); deleting it breaks the build.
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
