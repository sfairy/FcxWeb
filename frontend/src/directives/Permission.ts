// any-boundary: restored decompiled module surface
import Vue from "vue";
import store from "@/store/Index";

// v-permission="'add'" / v-permission="['edit','delete']" 按钮级权限指令。
function check(elementNode?: any, binding?: any) {
  const need: any = Array.isArray(binding.value) ? binding.value : [binding.value];
  const user: any = ((store.state as any).user && (store.state as any).user.info) || {};
  const perms: any = (user.permissions || user.Permissions || []).map((permissionEntry?: any) => String(permissionEntry).toLowerCase());
  const roles: any = (user.roles || user.Roles || []).map((roleEntry?: any) => String(roleEntry).toLowerCase());
  if (roles.indexOf("admin") >= 0 || perms.indexOf("*") >= 0) return true;
  return need.some((permissionEntrySecondary?: any) => perms.indexOf(String(permissionEntrySecondary).toLowerCase()) >= 0);
}
Vue.directive("permission", {
  inserted(elementNodeSecondary?: any, binding?: any) {
    if (!check(elementNodeSecondary, binding)) {
      elementNodeSecondary.parentNode && elementNodeSecondary.parentNode.removeChild(elementNodeSecondary);
    }
  }
});
export default Vue;
