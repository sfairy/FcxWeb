import Vue from "vue"

Vue.directive("fullscreen", {
  bind(el) {
    el.__ismFullscreenHandler = () => {
      if (!document.fullscreenElement) {
        el.requestFullscreen && el.requestFullscreen()
      } else {
        document.exitFullscreen && document.exitFullscreen()
      }
    }
    el.addEventListener("dblclick", el.__ismFullscreenHandler)
  },
  unbind(el) {
    if (el.__ismFullscreenHandler) el.removeEventListener("dblclick", el.__ismFullscreenHandler)
  }
})
