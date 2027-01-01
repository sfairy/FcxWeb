// any-boundary: restored decompiled module surface
// 权限模块：三套菜单变体（MenuConfig/OptMenuConfig/UserMenuConfig）与路由权限。
import menuConfig from "@/config/MenuConfig.json";
import optMenuConfig from "@/config/OptMenuConfig.json";
import userMenuConfig from "@/config/UserMenuConfig.json";
import uiRoutes from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
const menuTitles: Record<string, string> = menuTitlesJson as Record<string, string>;
const ROUTE_PATHS: any = {};
const ROUTE_META: any = {};
uiRoutes.forEach((menuPathEntry?: any) => {
  ROUTE_PATHS[menuPathEntry.router] = menuPathEntry.path;
  ROUTE_META[menuPathEntry.router] = menuPathEntry;
});

// 三套菜单变体（与原程序 conf/router/*.json 一致）
export const MENU_VARIANTS: any = {
  MenuConfig: menuConfig,
  OptMenuConfig: optMenuConfig,
  UserMenuConfig: userMenuConfig
};
export function resolveVariant(detailInfo?: any, explicit?: any) {
  if (explicit && MENU_VARIANTS[explicit]) return explicit;
  if (detailInfo) {
    if (detailInfo.menuVariant && MENU_VARIANTS[detailInfo.menuVariant]) return detailInfo.menuVariant;
    if (detailInfo.MenuVariant && MENU_VARIANTS[detailInfo.MenuVariant]) return detailInfo.MenuVariant;
    // 项目隔离用户使用精简用户菜单
    if (detailInfo.IsProjectUser || detailInfo.isProjectUser || detailInfo.userType === "project") return "UserMenuConfig";
    // 运维/优化模式开关
    if (detailInfo.OptMenu || detailInfo.optMenu) return "OptMenuConfig";
  }
  return "MenuConfig";
}
function normalizeMenu(nodes?: any, variant?: any) {
  return (nodes || []).filter((menuNode?: any) => !menuNode.invisible).map((menuNodeSecondary?: any) => {
    const entryKey: any = menuNodeSecondary.router || menuNodeSecondary.key || menuNodeSecondary.name || "";
    const children: any = normalizeMenu(menuNodeSecondary.children, variant);
    return {
      key: entryKey,
      title: menuNodeSecondary.title || menuNodeSecondary.name || menuTitles[entryKey] || entryKey,
      path: ROUTE_PATHS[entryKey] || menuNodeSecondary.path || (entryKey ? "/" + entryKey : ""),
      icon: menuNodeSecondary.icon || undefined,
      variant,
      children
    };
  });
}
const moduleState: any = {
  menus: [],
  routes: [],
  loaded: false,
  variant: "MenuConfig",
  permissions: [],
  buttons: []
};
const mutations: any = {
  SET_MENUS(moduleStateSecondary?: any, menus?: any) {
    moduleStateSecondary.menus = menus;
    const names: any[] = [];
    const walk: any = (nodes?: any) => {
      ;
      (nodes || []).forEach((menuNodeTertiary?: any) => {
        if (menuNodeTertiary.key) names.push(menuNodeTertiary.key);
        walk(menuNodeTertiary.children);
      });
    };
    walk(moduleStateSecondary.menus);
    moduleStateSecondary.routes = names;
    moduleStateSecondary.loaded = true;
  },
  SET_VARIANT(moduleStateTertiary?: any, variantName?: any) {
    moduleStateTertiary.variant = variantName;
  },
  SET_PERMISSIONS(moduleStateQuaternary?: any, perms?: any) {
    moduleStateQuaternary.permissions = perms || [];
  }
};
const actions: any = {
  loadVariant({ commit, state: moduleStateQuinary }: any, variant?: any) {
    const resolvedVariant: any = MENU_VARIANTS[variant] ? variant : "MenuConfig";
    commit("SET_VARIANT", resolvedVariant);
    const menus: any = normalizeMenu(MENU_VARIANTS[resolvedVariant], resolvedVariant);
    commit("SET_MENUS", menus);
    return Promise.resolve(menus);
  },
  loadMenus({ commit, dispatch, state: moduleStateSenary }: any, menus?: any) {
    if (Array.isArray(menus) && menus.length) {
      // 服务端下发菜单可能已带 title/children 或为字符串数组
      const normalized: any = menus.map((menuEntry?: any) => typeof menuEntry === "string" ? {
        router: menuEntry
      } : menuEntry);
      dispatch("loadVariant", moduleStateSenary.variant).then(() => {
        // 若服务端菜单包含非默认项，则以服务端菜单结构覆盖（保留本地标题映射）
        const serverMenus: any = normalizeMenu(menus.map((menuEntrySecondary?: any) => typeof menuEntrySecondary === "string" ? {
          router: menuEntrySecondary
        } : menuEntrySecondary), moduleStateSenary.variant);
        if (serverMenus.length) {
          commit("SET_MENUS", serverMenus);
        }
        return normalized;
      });
      return Promise.resolve(menus);
    }
    const stored: any = localStorage.getItem("ism-menu");
    if (stored) {
      try {
        const parsed: any = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) {
          const serverMenus: any = normalizeMenu(parsed, moduleStateSenary.variant);
          commit("SET_MENUS", serverMenus);
          return Promise.resolve(parsed);
        }
      } catch (caughtError: any) {
        // ignore
      }
    }
    return dispatch("loadVariant", moduleStateSenary.variant);
  },
  setVariant({
    commit,
    dispatch
  }: any, variant?: any) {
    return dispatch("loadVariant", variant);
  },
  setPermissions({
    commit
  }: any, perms?: any) {
    commit("SET_PERMISSIONS", perms || []);
  }
};
const getters: any = {
  routeNames: (moduleStateSeptenary?: any) => moduleStateSeptenary.routes,
  menuTree: (moduleStateOctonary?: any) => moduleStateOctonary.menus,
  hasRoute: (moduleStateNonary?: any) => (entityName?: any) => !moduleStateNonary.loaded || moduleStateNonary.routes.indexOf(entityName) >= 0,
  hasPermission: (moduleStateDenary?: any) => (perm?: any) => {
    if (!perm || !moduleStateDenary.permissions.length) return true;
    return moduleStateDenary.permissions.indexOf(perm) >= 0;
  }
};
export default {
  namespaced: true,
  state: moduleState,
  mutations,
  actions,
  getters
};
