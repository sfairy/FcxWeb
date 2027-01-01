import type { Directive, DirectiveBinding } from "vue";
import { getActivePinia } from "pinia";
import { useUserStore } from "@/stores/user";
import { useAccountStore } from "@/stores/account";

function identifiers(entries: unknown[]): string[] {
  return entries
    .map((entry?: DynamicValue) => {
      if (entry == null) return "";
      if (typeof entry === "object") {
        const obj: DynamicValue = entry as Record<string, unknown>;
        return String(obj.id ?? obj.Id ?? obj.name ?? obj.Name ?? obj.operation ?? obj.Operation ?? obj.key ?? "");
      }
      return String(entry);
    })
    .map((item?: DynamicValue) => item.trim().toLowerCase())
    .filter(Boolean);
}

function checkPermission(binding: DirectiveBinding): boolean {
  let account: Record<string, unknown> | null = null;
  let userInfo: Record<string, unknown> = {};
  if (getActivePinia()) {
    try {
      const userStore: DynamicValue = useUserStore();
      const user: DynamicValue = userStore.info as Record<string, unknown> | null;
      userInfo = ((user && (user.info as Record<string, unknown>)) || user || {}) as Record<string, unknown>;
      account = useAccountStore() as unknown as Record<string, unknown>;
    } catch {
      account = null;
    }
  }
  const userObj: DynamicValue = (account && account.user) as Record<string, unknown> | null;
  const mergedUser: DynamicValue = { ...userInfo, ...(userObj || {}) };
  const permsSource: DynamicValue = [
    ...(((account && account.permissions) as unknown[]) || []),
    ...((mergedUser.permissions || mergedUser.Permissions || []) as unknown[])
  ];
  const rolesSource: DynamicValue = [
    ...(((account && account.roles) as unknown[]) || []),
    ...((mergedUser.roles || mergedUser.Roles || []) as unknown[])
  ];
  const perms: DynamicValue = identifiers(permsSource);
  const roles: DynamicValue = identifiers(rolesSource);
  if (roles.includes("admin") || perms.includes("*")) return true;
  const need: DynamicValue = identifiers(Array.isArray(binding.value) ? binding.value : [binding.value]);
  return need.some((entry?: DynamicValue) => roles.includes(entry) || perms.includes(entry));
}

function apply(el: HTMLElement, binding: DirectiveBinding) {
  if (!checkPermission(binding)) {
    if (el.parentNode) el.parentNode.removeChild(el);
  }
}

export const permissionDirective: Directive = {
  mounted(el?: DynamicValue, binding?: DynamicValue) {
    apply(el as HTMLElement, binding);
  },
  updated(el?: DynamicValue, binding?: DynamicValue) {
    apply(el as HTMLElement, binding);
  }
};

export default permissionDirective;
