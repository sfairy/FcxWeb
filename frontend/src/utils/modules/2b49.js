// External webpack module 2b49 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 2 source files (e.g. components/common/ProjectLayout.vue, constants/modules/028b.js); deleting it breaks the build.
const HeaderAvatar = {
  name: "HeaderAvatar",
  props: { user: { type: Object, default: () => ({}) } },
  render(h) {
    const name = (this.user && (this.user.name || this.user.Username || this.user.username)) || "";
    return h("span", { class: "header-avatar" }, name ? name.slice(0, 2) : "");
  }
};
export const a = HeaderAvatar;
export default HeaderAvatar;
