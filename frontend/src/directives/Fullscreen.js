import Vue from "vue";
Vue.directive("fullscreen", {
  bind(elementNode) {
    elementNode.__ismFullscreenHandler = () => {
      if (!document.fullscreenElement) {
        elementNode.requestFullscreen && elementNode.requestFullscreen();
      } else {
        document.exitFullscreen && document.exitFullscreen();
      }
    };
    elementNode.addEventListener("dblclick", elementNode.__ismFullscreenHandler);
  },
  unbind(elementNodeSecondary) {
    if (elementNodeSecondary.__ismFullscreenHandler) elementNodeSecondary.removeEventListener("dblclick", elementNodeSecondary.__ismFullscreenHandler);
  }
});
