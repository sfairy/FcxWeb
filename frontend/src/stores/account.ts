import { defineStore } from "pinia";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

function loadUser(): DynamicRecord | null {
  try {
    return JSON.parse(localStorage.getItem("ism-user") || "null") as DynamicRecord | null;
  } catch {
    return null;
  }
}

export const useAccountStore = defineStore("account", {
  state: () => ({
    user: loadUser(),
    roles: [] as DynamicValue[],
    permissions: [] as DynamicValue[],
    routesConfig: [] as DynamicValue[]
  }),
  actions: {
    setUser(user: DynamicRecord | null) {
      this.user = user || null;
      try {
        if (user) localStorage.setItem("ism-user", JSON.stringify(user));
        else localStorage.removeItem("ism-user");
      } catch {
        // ignore storage failures
      }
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
    }
  }
});

export type AccountStore = ReturnType<typeof useAccountStore>;
