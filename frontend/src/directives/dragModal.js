// Recovered webpack module 41fe from chunk-601ec172.
// Evidence: chunk-601ec172.5d0c0b1c.js defines "41fe" with a real body (no __webpack_require__ re-export):
// it imports the Vue singleton (module a026) and registers a global "drag-modal" directive.
// Original behaviour reproduced verbatim: on the modal's nextTick it binds onmousedown on .ant-modal-header
// and drags the .ant-modal element by adjusting left/top, firing the bound value's onDragEnd on mouseup.
// This is a side-effect-only module: it exports nothing, it registers a directive used by
// v-drag-modal in deviceDataModel.vue, ISMDeviceConfig.vue, gB28181Device, deviceCustomData and others.
import Vue from "vue"

function getModalHeader(modalEl) {
  return modalEl.getElementsByClassName("ant-modal-header")[0]
}

Vue.directive("drag-modal", function (binding, vnode, vm) {
  Vue.nextTick(function () {
    if (!vm.componentInstance || !vm.componentInstance.visible) return
    var modal = vm.el && vm.el.getElementsByClassName ? vm.el.getElementsByClassName("ant-modal")[0] : null
    modal = modal || (vnode && vnode.elm && vnode.elm.getElementsByClassName
      ? vnode.elm.getElementsByClassName("ant-modal")[0]
      : null)
    var header = modal && getModalHeader(modal)
    if (!modal || !header) return
    header.onmousedown = function (e) {
      e.preventDefault()
      var startX = e.clientX
      var startY = e.clientY
      var startLeft = parseFloat(modal.style.left) || modal.left || 0
      var startTop = parseFloat(modal.style.top) || modal.top || 0
      document.onmousemove = function (me) {
        modal.left = startLeft + (me.clientX - startX)
        modal.top = startTop + (me.clientY - startY)
        modal.style.left = modal.left + "px"
        modal.style.top = modal.top + "px"
      }
      document.onmouseup = function () {
        document.onmousemove = null
        document.onmouseup = null
        if (header.releaseCapture) header.releaseCapture()
        var value = binding && binding.value
        if (value && typeof value.onDragEnd === "function") {
          value.onDragEnd({ left: modal.left || 0, top: modal.top || 0, modal: modal })
        }
      }
      if (header.setCapture) header.setCapture()
    }
  })
})
