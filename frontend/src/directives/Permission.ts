import type { Directive, DirectiveBinding } from "vue";
import { getActivePinia } from "pinia";
import { useUserStore } from "@/stores/user";

function checkPermission(binding: DirectiveBinding): boolean {
  let info: Record<string, unknown> = {};
  if (getActivePinia()) {
    try {
      const userStore = useUserStore();
      const user = userStore.info as Record<string, unknown> | null;
      const infoSource = (user && (user.info as Record<string, unknown>)) || user || {};
      info = infoSource;
    } catch {
      info = {};
    }
  }
  const need: unknown[] = Array.isArray(binding.value) ? binding.value : [binding.value];
  const permsSource = (info.permissions || info.Permissions || []) as unknown[];
  const rolesSource = (info.roles || info.Roles || []) as unknown[];
  const perms = permsSource.map((entry) => String(entry).toLowerCase());
  const roles = rolesSource.map((entry) => String(entry).toLowerCase());
  if (roles.indexOf("admin") >= 0 || perms.indexOf("*") >= 0) return true;
  return need.some((entry) => perms.indexOf(String(entry).toLowerCase()) >= 0);
}

function apply(el: HTMLElement, binding: DirectiveBinding) {
  if (!checkPermission(binding)) {
    if (el.parentNode) el.parentNode.removeChild(el);
  }
}

export const permissionDirective: Directive = {
  mounted(el, binding) {
    apply(el as HTMLElement, binding);
  },
  updated(el, binding) {
    apply(el as HTMLElement, binding);
  }
};

export default permissionDirective;
