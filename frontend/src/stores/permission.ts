import { defineStore } from "pinia";
import menuConfig from "@/config/MenuConfig.json";
import optMenuConfig from "@/config/OptMenuConfig.json";
import userMenuConfig from "@/config/UserMenuConfig.json";
import uiRoutesJson from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
import type { DynamicRecord, DynamicValue } from "@/types/dynamic";

const menuTitles = menuTitlesJson as Record<string, string>;
const uiRoutes = uiRoutesJson as Array<DynamicRecord>;
const ROUTE_PATHS: DynamicRecord = {};
const ROUTE_META: DynamicRecord = {};
uiRoutes.forEach((entry) => {
  if (entry.router) {
    ROUTE_PATHS[entry.router as string] = entry.path;
    ROUTE_META[entry.router as string] = entry;
  }
});

export const MENU_VARIANTS: Record<string, DynamicValue> = {
  MenuConfig: menuConfig,
  OptMenuConfig: optMenuConfig,
  UserMenuConfig: userMenuConfig
};

export function resolveVariant(detailInfo?: DynamicRecord, explicit?: string): string {
  if (explicit && MENU_VARIANTS[explicit]) return explicit;
  if (detailInfo) {
    if (detailInfo.menuVariant && MENU_VARIANTS[detailInfo.menuVariant as string]) return detailInfo.menuVariant as string;
    if (detailInfo.MenuVariant && MENU_VARIANTS[detailInfo.MenuVariant as string]) return detailInfo.MenuVariant as string;
    if (detailInfo.IsProjectUser || detailInfo.isProjectUser || detailInfo.userType === "project") return "UserMenuConfig";
    if (detailInfo.OptMenu || detailInfo.optMenu) return "OptMenuConfig";
  }
  return "MenuConfig";
}

function collectInvisibleKeys(nodes: DynamicValue, out: Set<string>): void {
  if (!Array.isArray(nodes)) return;
  nodes.forEach((node) => {
    if (!node || typeof node !== "object") return;
    const record = node as DynamicRecord;
    const key = record.router || record.key || record.name;
    if (record.invisible && typeof key === "string" && key) out.add(key);
    collectInvisibleKeys(record.children as DynamicValue, out);
  });
}

function normalizeMenu(nodes?: DynamicValue, variant?: string): DynamicValue[] {
  if (!Array.isArray(nodes)) return [];
  const hidden = new Set<string>();
  if (variant && MENU_VARIANTS[variant]) collectInvisibleKeys(MENU_VARIANTS[variant], hidden);
  return nodes
    .filter((node) => node && !node.invisible && !hidden.has(String(node.router || node.key || node.name || "")))
    .map((node) => {
      const key = node.router || node.key || node.name || "";
      const children = normalizeMenu(node.children, variant);
      const meta = (ROUTE_META[key] as DynamicRecord) || {};
      const serverName = typeof node.name === "string" && node.name !== key && node.name !== node.router ? node.name : "";
      return {
        key,
        title: node.title || menuTitles[key] || meta.title || serverName || (node.name as string) || key,
        path: ROUTE_PATHS[key] || node.path || meta.routePath || (key ? "/" + key : ""),
        icon: node.icon || meta.icon || undefined,
        variant,
        children
      };
    });
}

export const usePermissionStore = defineStore("permission", {
  state: () => ({
    menus: [] as DynamicValue[],
    routes: [] as DynamicValue[],
    loaded: false,
    variant: "MenuConfig",
    permissions: [] as DynamicValue[],
    buttons: [] as DynamicValue[]
  }),
  getters: {
    routeNames: (state) => state.routes,
    menuTree: (state) => state.menus,
    hasRoute: (state) => (name: string) => !state.loaded || state.routes.indexOf(name) >= 0,
    hasPermission: (state) => (perm: DynamicValue) => {
      if (!perm || !state.permissions.length) return true;
      return state.permissions.indexOf(perm) >= 0;
    }
  },
  actions: {
    setMenus(menus: DynamicValue[]) {
      this.menus = menus;
      const names: DynamicValue[] = [];
      const walk = (nodes?: DynamicValue) => {
        (nodes || []).forEach((node: DynamicRecord) => {
          if (node.key) names.push(node.key);
          walk(node.children);
        });
      };
      walk(this.menus);
      this.routes = names;
      this.loaded = true;
    },
    setVariant(variant: string) {
      this.variant = variant;
    },
    setPermissions(perms: DynamicValue[]) {
      this.permissions = perms || [];
    },
    loadVariant(variant?: string) {
      const resolved = variant && MENU_VARIANTS[variant] ? variant : "MenuConfig";
      this.setVariant(resolved);
      const menus = normalizeMenu(MENU_VARIANTS[resolved], resolved);
      this.setMenus(menus);
      return Promise.resolve(menus);
    },
    loadMenus(menus?: DynamicValue) {
      const variant = this.variant;
      if (Array.isArray(menus) && menus.length) {
        const normalized = menus.map((entry) => (typeof entry === "string" ? { router: entry } : entry));
        this.loadVariant(variant).then(() => {
          const serverMenus = normalizeMenu(normalized, variant);
          if (serverMenus.length) this.setMenus(serverMenus);
        });
        return Promise.resolve(menus);
      }
      const stored = localStorage.getItem("fcxweb-menu");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length) {
            this.setMenus(normalizeMenu(parsed, variant));
            return Promise.resolve(parsed);
          }
        } catch {
          // ignore invalid cache
        }
      }
      return this.loadVariant(variant);
    },
    setVariantAndLoad(variant?: string) {
      return this.loadVariant(variant);
    }
  }
});

export type PermissionStore = ReturnType<typeof usePermissionStore>;
