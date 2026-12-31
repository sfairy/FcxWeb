// 权限模块：三套菜单变体（MenuConfig/OptMenuConfig/UserMenuConfig）与路由权限。
import menuConfig from "@/config/MenuConfig.json";
import optMenuConfig from "@/config/OptMenuConfig.json";
import userMenuConfig from "@/config/UserMenuConfig.json";
import uiRoutes from "@/config/UiRoutes.json";
import menuTitles from "@/config/MenuTitles.json";
const ROUTE_PATHS = {};
const ROUTE_META = {};
uiRoutes.forEach(menuPathEntry => {
  ROUTE_PATHS[menuPathEntry.router] = menuPathEntry.path;
  ROUTE_META[menuPathEntry.router] = menuPathEntry;
});

// 三套菜单变体（与原程序 conf/router/*.json 一致）
export const MENU_VARIANTS = {
  MenuConfig: menuConfig,
  OptMenuConfig: optMenuConfig,
  UserMenuConfig: userMenuConfig
};
export function resolveVariant(detailInfo, explicit) {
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
function normalizeMenu(nodes, variant) {
  return (nodes || []).filter(menuNode => !menuNode.invisible).map(menuNodeSecondary => {
    const entryKey = menuNodeSecondary.router || menuNodeSecondary.key || menuNodeSecondary.name || "";
    const meta = ROUTE_META[entryKey] || {};
    const children = normalizeMenu(menuNodeSecondary.children, variant);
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
const moduleState = {
  menus: [],
  routes: [],
  loaded: false,
  variant: "MenuConfig",
  permissions: [],
  buttons: []
};
const mutations = {
  SET_MENUS(moduleStateSecondary, menus) {
    moduleStateSecondary.menus = menus;
    const names = [];
    const walk = nodes => {
      ;
      (nodes || []).forEach(menuNodeTertiary => {
        if (menuNodeTertiary.key) names.push(menuNodeTertiary.key);
        walk(menuNodeTertiary.children);
      });
    };
    walk(moduleStateSecondary.menus);
    moduleStateSecondary.routes = names;
    moduleStateSecondary.loaded = true;
  },
  SET_VARIANT(moduleStateTertiary, variantName) {
    moduleStateTertiary.variant = variantName;
  },
  SET_PERMISSIONS(moduleStateQuaternary, perms) {
    moduleStateQuaternary.permissions = perms || [];
  }
};
const actions = {
  loadVariant({
    commit,
    state: moduleStateQuinary
  }, variant) {
    const resolvedVariant = MENU_VARIANTS[variant] ? variant : "MenuConfig";
    commit("SET_VARIANT", resolvedVariant);
    const menus = normalizeMenu(MENU_VARIANTS[resolvedVariant], resolvedVariant);
    commit("SET_MENUS", menus);
    return Promise.resolve(menus);
  },
  loadMenus({
    commit,
    dispatch,
    state: moduleStateSenary
  }, menus) {
    if (Array.isArray(menus) && menus.length) {
      // 服务端下发菜单可能已带 title/children 或为字符串数组
      const normalized = menus.map(menuEntry => typeof menuEntry === "string" ? {
        router: menuEntry
      } : menuEntry);
      dispatch("loadVariant", moduleStateSenary.variant).then(() => {
        // 若服务端菜单包含非默认项，则以服务端菜单结构覆盖（保留本地标题映射）
        const serverMenus = normalizeMenu(menus.map(menuEntrySecondary => typeof menuEntrySecondary === "string" ? {
          router: menuEntrySecondary
        } : menuEntrySecondary), moduleStateSenary.variant);
        if (serverMenus.length) {
          commit("SET_MENUS", serverMenus);
        }
        return normalized;
      });
      return Promise.resolve(menus);
    }
    const stored = localStorage.getItem("ism-menu");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) {
          const serverMenus = normalizeMenu(parsed, moduleStateSenary.variant);
          commit("SET_MENUS", serverMenus);
          return Promise.resolve(parsed);
        }
      } catch (caughtError) {
        // ignore
      }
    }
    return dispatch("loadVariant", moduleStateSenary.variant);
  },
  setVariant({
    commit,
    dispatch
  }, variant) {
    return dispatch("loadVariant", variant);
  },
  setPermissions({
    commit
  }, perms) {
    commit("SET_PERMISSIONS", perms || []);
  }
};
const getters = {
  routeNames: moduleStateSeptenary => moduleStateSeptenary.routes,
  menuTree: moduleStateOctonary => moduleStateOctonary.menus,
  hasRoute: moduleStateNonary => entityName => !moduleStateNonary.loaded || moduleStateNonary.routes.indexOf(entityName) >= 0,
  hasPermission: moduleStateDenary => perm => {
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
