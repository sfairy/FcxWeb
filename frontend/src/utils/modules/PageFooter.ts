import { defineComponent, h, type PropType } from "vue";
import type { DynamicValue } from "@/types/dynamic";

export const PageFooter: DynamicValue = defineComponent({
  name: "PageFooter",
  props: {
    linkList: { type: Array as PropType<DynamicValue[]>, default: () => [] },
    links: { type: Array as PropType<DynamicValue[]>, default: () => [] },
    copyright: { type: String, default: "" },
    version: { type: String, default: "" }
  },
  setup(props?: DynamicValue) {
    return () => {
      const items: DynamicValue[] = (props.linkList && props.linkList.length ? props.linkList : props.links) || [];
      const children: DynamicValue[] = [];
      if (props.copyright) children.push(h("span", { class: "copyright" }, props.copyright));
      items.forEach((entry?: DynamicValue, index?: DynamicValue) => {
        const link: DynamicValue = typeof entry === "string" ? { title: entry, href: entry } : entry || {};
        children.push(
          h(
            "a",
            {
              key: index,
              class: "link",
              href: link.href || link.url || "#",
              target: link.target || "_blank",
              rel: "noopener noreferrer"
            },
            link.title || link.name || link.text || link.label || ""
          )
        );
      });
      if (props.version) children.push(h("span", { class: "version" }, "v" + props.version));
      return h("div", { class: "page-footer" }, children);
    };
  }
});

export default PageFooter;
