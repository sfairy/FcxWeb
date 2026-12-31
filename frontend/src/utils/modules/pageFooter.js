// PageFooter component recovered from original webpack module 613e.
// Props follow the recovered layout usage: linkList, copyright, version.
const PageFooter = {
  name: "PageFooter",
  props: {
    linkList: { type: Array, default: () => [] },
    links: { type: Array, default: () => [] },
    copyright: { type: String, default: "" },
    version: { type: String, default: "" }
  },
  render(h) {
    const items = (this.linkList && this.linkList.length ? this.linkList : this.links) || [];
    const children = [];
    if (this.copyright) children.push(h("span", { staticClass: "copyright" }, this.copyright));
    items.forEach((item, index) => {
      const link = typeof item === "string" ? { title: item, href: item } : item || {};
      children.push(
        h(
          "a",
          {
            key: index,
            staticClass: "link",
            attrs: {
              href: link.href || link.url || "#",
              target: link.target || "_blank",
              rel: "noopener noreferrer"
            }
          },
          link.title || link.name || link.text || link.label || ""
        )
      );
    });
    if (this.version) children.push(h("span", { staticClass: "version" }, "v" + this.version));
    return h("div", { staticClass: "page-footer" }, children);
  }
};

export { PageFooter };
export default PageFooter;
