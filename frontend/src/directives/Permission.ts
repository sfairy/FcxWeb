import type { Directive, DirectiveBinding } from "vue";
import { getActivePinia } from "pinia";
import { useUserStore } from "@/stores/user";
import { useAccountStore } from "@/stores/account";

function identifiers(entries: unknown[]): string[] {
  return entries
    .map((entry) => {
      if (entry == null) return "";
      if (typeof entry === "object") {
        const obj = entry as Record<string, unknown>;
        return String(obj.id ?? obj.Id ?? obj.name ?? obj.Name ?? obj.operation ?? obj.Operation ?? obj.key ?? "");
      }
      return String(entry);
    })
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

function checkPermission(binding: DirectiveBinding): boolean {
  let account: Record<string, unknown> | null = null;
  let userInfo: Record<string, unknown> = {};
  if (getActivePinia()) {
    try {
      const userStore = useUserStore();
      const user = userStore.info as Record<string, unknown> | null;
      userInfo = ((user && (user.info as Record<string, unknown>)) || user || {}) as Record<string, unknown>;
      account = useAccountStore() as unknown as Record<string, unknown>;
    } catch {
      account = null;
    }
  }
  const userObj = (account && account.user) as Record<string, unknown> | null;
  const mergedUser = { ...userInfo, ...(userObj || {}) };
  const permsSource = [
    ...(((account && account.permissions) as unknown[]) || []),
    ...((mergedUser.permissions || mergedUser.Permissions || []) as unknown[])
  ];
  const rolesSource = [
    ...(((account && account.roles) as unknown[]) || []),
    ...((mergedUser.roles || mergedUser.Roles || []) as unknown[])
  ];
  const perms = identifiers(permsSource);
  const roles = identifiers(rolesSource);
  if (roles.includes("admin") || perms.includes("*")) return true;
  const need = identifiers(Array.isArray(binding.value) ? binding.value : [binding.value]);
  return need.some((entry) => roles.includes(entry) || perms.includes(entry));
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
