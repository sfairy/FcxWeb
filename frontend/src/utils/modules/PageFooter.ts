// any-boundary: restored decompiled module surface
// PageFooter component recovered from original webpack module 613e.
// Props follow the recovered layout usage: linkList, copyright, version.
const PageFooter: any = {
  name: "PageFooter",
  props: {
    linkList: {
      type: Array,
      default: () => []
    },
    links: {
      type: Array,
      default: () => []
    },
    copyright: {
      type: String,
      default: ""
    },
    version: {
      type: String,
      default: ""
    }
  },
  render(this: any, createElement?: any) {
    const entryItems: any = (this.linkList && this.linkList.length ? this.linkList : this.links) || [];
    const children: any[] = [];
    if (this.copyright) children.push(createElement("span", {
      staticClass: "copyright"
    }, this.copyright));
    entryItems.forEach((entryItem?: any, itemIndex?: any) => {
      const link: any = typeof entryItem === "string" ? {
        title: entryItem,
        href: entryItem
      } : entryItem || {};
      children.push(createElement("a", {
        key: itemIndex,
        staticClass: "link",
        attrs: {
          href: link.href || link.url || "#",
          target: link.target || "_blank",
          rel: "noopener noreferrer"
        }
      }, link.title || link.name || link.text || link.label || ""));
    });
    if (this.version) children.push(createElement("span", {
      staticClass: "version"
    }, "v" + this.version));
    return createElement("div", {
      staticClass: "page-footer"
    }, children);
  }
};
export { PageFooter };
export default PageFooter;
