import Vue from "vue"
import store from "@/store"

// v-permission="'add'" / v-permission="['edit','delete']" 按钮级权限指令。
function check(el, binding) {
  const need = Array.isArray(binding.value) ? binding.value : [binding.value]
  const user = store.state.user.info || {}
  const perms = (user.permissions || user.Permissions || []).map((p) => String(p).toLowerCase())
  const roles = (user.roles || user.Roles || []).map((r) => String(r).toLowerCase())
  if (roles.indexOf("admin") >= 0 || perms.indexOf("*") >= 0) return true
  return need.some((p) => perms.indexOf(String(p).toLowerCase()) >= 0)
}

Vue.directive("permission", {
  inserted(el, binding) {
    if (!check(el, binding)) {
      el.parentNode && el.parentNode.removeChild(el)
    }
  }
})

export default Vue
