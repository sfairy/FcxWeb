import type { Directive } from "vue";

interface FullscreenElement extends HTMLElement {
  __ismFullscreenHandler?: () => void;
}

export const fullscreenDirective: Directive = {
  mounted(el) {
    const node = el as FullscreenElement;
    node.__ismFullscreenHandler = () => {
      if (!document.fullscreenElement) {
        node.requestFullscreen && node.requestFullscreen();
      } else {
        document.exitFullscreen && document.exitFullscreen();
      }
    };
    node.addEventListener("dblclick", node.__ismFullscreenHandler);
  },
  unmounted(el) {
    const node = el as FullscreenElement;
    if (node.__ismFullscreenHandler) {
      node.removeEventListener("dblclick", node.__ismFullscreenHandler);
    }
  }
};

export default fullscreenDirective;
