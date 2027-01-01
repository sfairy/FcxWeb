import type { Directive } from "vue";

interface FullscreenElement extends HTMLElement {
  __fcxwebFullscreenHandler?: () => void;
}

export const fullscreenDirective: Directive = {
  mounted(el) {
    const node = el as FullscreenElement;
    node.__fcxwebFullscreenHandler = () => {
      if (!document.fullscreenElement) {
        node.requestFullscreen && node.requestFullscreen();
      } else {
        document.exitFullscreen && document.exitFullscreen();
      }
    };
    node.addEventListener("dblclick", node.__fcxwebFullscreenHandler);
  },
  unmounted(el) {
    const node = el as FullscreenElement;
    if (node.__fcxwebFullscreenHandler) {
      node.removeEventListener("dblclick", node.__fcxwebFullscreenHandler);
    }
  }
};

export default fullscreenDirective;
