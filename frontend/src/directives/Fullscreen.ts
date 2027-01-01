import type { Directive } from "vue";

interface FullscreenElement extends HTMLElement {
  __fcxwebFullscreenHandler?: () => void;
}

export const fullscreenDirective: Directive = {
  mounted(el?: DynamicValue) {
    const node: DynamicValue = el as FullscreenElement;
    node.__fcxwebFullscreenHandler = () => {
      if (!document.fullscreenElement) {
        node.requestFullscreen && node.requestFullscreen();
      } else {
        document.exitFullscreen && document.exitFullscreen();
      }
    };
    node.addEventListener("dblclick", node.__fcxwebFullscreenHandler);
  },
  unmounted(el?: DynamicValue) {
    const node: DynamicValue = el as FullscreenElement;
    if (node.__fcxwebFullscreenHandler) {
      node.removeEventListener("dblclick", node.__fcxwebFullscreenHandler);
    }
  }
};

export default fullscreenDirective;
