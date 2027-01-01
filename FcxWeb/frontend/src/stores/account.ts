import { defineStore } from "pinia";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

function loadUser(): DynamicRecord | null {
  try {
    return JSON.parse(localStorage.getItem("fcxweb-user") || "null") as DynamicRecord | null;
  } catch {
    return null;
  }
}

function loadList(key: string): DynamicValue[] {
  try {
    const parsed: DynamicValue = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveList(key: string, value: DynamicValue[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(Array.isArray(value) ? value : []));
  } catch {
    // ignore storage failures
  }
}

export const useAccountStore: DynamicValue = defineStore("account", {
  state: () => ({
    user: loadUser(),
    roles: loadList("fcxweb-roles"),
    permissions: loadList("fcxweb-permissions"),
    routesConfig: [] as DynamicValue[]
  }),
  actions: {
    setUser(user: DynamicRecord | null) {
      this.user = user || null;
      try {
        if (user) localStorage.setItem("fcxweb-user", JSON.stringify(user));
        else localStorage.removeItem("fcxweb-user");
      } catch {
        // ignore storage failures
      }
      return user;
    },
    setRoles(roles: DynamicValue[]) {
      this.roles = Array.isArray(roles) ? roles : [];
      saveList("fcxweb-roles", this.roles);
      return roles;
    },
    setPermissions(permissions: DynamicValue[]) {
      this.permissions = Array.isArray(permissions) ? permissions : [];
      saveList("fcxweb-permissions", this.permissions);
      return permissions;
    },
    setRoutesConfig(config: DynamicValue[]) {
      this.routesConfig = Array.isArray(config) ? config : [];
      return config;
    }
  }
});

export type AccountStore = ReturnType<typeof useAccountStore>;
