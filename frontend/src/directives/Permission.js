import Vue from "vue";
import store from "@/store/Index";

// v-permission="'add'" / v-permission="['edit','delete']" 按钮级权限指令。
function check(elementNode, binding) {
  const need = Array.isArray(binding.value) ? binding.value : [binding.value];
  const user = store.state.user.info || {};
  const perms = (user.permissions || user.Permissions || []).map(permissionEntry => String(permissionEntry).toLowerCase());
  const roles = (user.roles || user.Roles || []).map(roleEntry => String(roleEntry).toLowerCase());
  if (roles.indexOf("admin") >= 0 || perms.indexOf("*") >= 0) return true;
  return need.some(permissionEntrySecondary => perms.indexOf(String(permissionEntrySecondary).toLowerCase()) >= 0);
}
Vue.directive("permission", {
  inserted(elementNodeSecondary, binding) {
    if (!check(elementNodeSecondary, binding)) {
      elementNodeSecondary.parentNode && elementNodeSecondary.parentNode.removeChild(elementNodeSecondary);
    }
  }
});
export default Vue;
