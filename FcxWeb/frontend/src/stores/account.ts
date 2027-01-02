import { defineStore } from "pinia";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

/**
 * 账号与权限 store：仅保留运行期内存状态，不把用户资料、角色、权限写入 localStorage。
 */
export const useAccountStore: DynamicValue = defineStore("account", {
  state: () => ({
    user: null as DynamicRecord | null,
    roles: [] as DynamicValue[],
    permissions: [] as DynamicValue[],
    routesConfig: [] as DynamicValue[]
  }),
  actions: {
    setUser(user: DynamicRecord | null) {
      this.user = user || null;
      return user;
    },
    setRoles(roles: DynamicValue[]) {
      this.roles = Array.isArray(roles) ? roles : [];
      return roles;
    },
    setPermissions(permissions: DynamicValue[]) {
      this.permissions = Array.isArray(permissions) ? permissions : [];
      return permissions;
    },
    setRoutesConfig(config: DynamicValue[]) {
      this.routesConfig = Array.isArray(config) ? config : [];
      return config;
    },
    clear() {
      this.user = null;
      this.roles = [];
      this.permissions = [];
      this.routesConfig = [];
    }
  }
});

export type AccountStore = ReturnType<typeof useAccountStore>;
