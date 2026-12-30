// External webpack module 613e (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 6 source files (e.g. components/common/CommonLayout__chunk_49ddafdc.vue, components/common/CommonLayout__chunk_57afff20.vue, components/common/CommonLayout__chunk_a0afa286.vue); deleting it breaks the build.
const PageFooter = {
  name: "PageFooter",
  props: { links: { type: Array, default: () => [] }, copyright: { type: String, default: "" } },
  render(h) {
    return h("div", { class: "page-footer" }, [
      h("span", this.copyright || ""),
      ...this.links.map((x, i) => h("a", { key: i, attrs: { href: x.href || x.url || "#", target: "_blank" } }, x.name || x.title || x.text || ""))
    ]);
  }
};
export const a = PageFooter;
export default PageFooter;
