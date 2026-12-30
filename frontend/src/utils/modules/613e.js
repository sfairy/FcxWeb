// Recovered external module 613e (mapped from original bundle evidence).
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
