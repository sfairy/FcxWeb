// 权限模块：三套菜单变体（MenuConfig/OptMenuConfig/UserMenuConfig）与路由权限。
import menuConfig from "@/config/MenuConfig.json"
import optMenuConfig from "@/config/OptMenuConfig.json"
import userMenuConfig from "@/config/UserMenuConfig.json"
import uiRoutes from "@/config/ui-routes.json"
import menuTitles from "@/config/menu-titles.json"

const ROUTE_PATHS = {}
const ROUTE_META = {}
uiRoutes.forEach((p) => {
  ROUTE_PATHS[p.router] = p.path
  ROUTE_META[p.router] = p
})

// 三套菜单变体（与原程序 conf/router/*.json 一致）
export const MENU_VARIANTS = {
  MenuConfig: menuConfig,
  OptMenuConfig: optMenuConfig,
  UserMenuConfig: userMenuConfig
}

export function resolveVariant(info, explicit) {
  if (explicit && MENU_VARIANTS[explicit]) return explicit
  if (info) {
    if (info.menuVariant && MENU_VARIANTS[info.menuVariant]) return info.menuVariant
    if (info.MenuVariant && MENU_VARIANTS[info.MenuVariant]) return info.MenuVariant
    // 项目隔离用户使用精简用户菜单
    if (info.IsProjectUser || info.isProjectUser || info.userType === "project") return "UserMenuConfig"
    // 运维/优化模式开关
    if (info.OptMenu || info.optMenu) return "OptMenuConfig"
  }
  return "MenuConfig"
}

function normalizeMenu(nodes, variant) {
  return (nodes || [])
    .filter((n) => !n.invisible)
    .map((n) => {
      const key = n.router || n.key || n.name || ""
      const meta = ROUTE_META[key] || {}
      const children = normalizeMenu(n.children, variant)
      return {
        key,
        title: n.title || n.name || menuTitles[key] || key,
        path: ROUTE_PATHS[key] || n.path || (key ? "/" + key : ""),
        icon: n.icon || undefined,
        variant,
        children
      }
    })
}

const state = {
  menus: [],
  routes: [],
  loaded: false,
  variant: "MenuConfig",
  permissions: [],
  buttons: []
}

const mutations = {
  SET_MENUS(state, menus) {
    state.menus = menus
    const names = []
    const walk = (nodes) => {
      ;(nodes || []).forEach((n) => {
        if (n.key) names.push(n.key)
        walk(n.children)
      })
    }
    walk(state.menus)
    state.routes = names
    state.loaded = true
  },
  SET_VARIANT(state, v) {
    state.variant = v
  },
  SET_PERMISSIONS(state, perms) {
    state.permissions = perms || []
  }
}

const actions = {
  loadVariant({ commit, state }, variant) {
    const v = MENU_VARIANTS[variant] ? variant : "MenuConfig"
    commit("SET_VARIANT", v)
    const menus = normalizeMenu(MENU_VARIANTS[v], v)
    commit("SET_MENUS", menus)
    return Promise.resolve(menus)
  },
  loadMenus({ commit, dispatch, state }, menus) {
    if (Array.isArray(menus) && menus.length) {
      // 服务端下发菜单可能已带 title/children 或为字符串数组
      const normalized = menus.map((m) => (typeof m === "string" ? { router: m } : m))
      dispatch("loadVariant", state.variant).then(() => {
        // 若服务端菜单包含非默认项，则以服务端菜单结构覆盖（保留本地标题映射）
        const serverMenus = normalizeMenu(menus.map((m) => (typeof m === "string" ? { router: m } : m)), state.variant)
        if (serverMenus.length) {
          commit("SET_MENUS", serverMenus)
        }
        return normalized
      })
      return Promise.resolve(menus)
    }
    const stored = localStorage.getItem("ism-menu")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length) {
          const serverMenus = normalizeMenu(parsed, state.variant)
          commit("SET_MENUS", serverMenus)
          return Promise.resolve(parsed)
        }
      } catch (e) {
        // ignore
      }
    }
    return dispatch("loadVariant", state.variant)
  },
  setVariant({ commit, dispatch }, variant) {
    return dispatch("loadVariant", variant)
  },
  setPermissions({ commit }, perms) {
    commit("SET_PERMISSIONS", perms || [])
  }
}

const getters = {
  routeNames: (state) => state.routes,
  menuTree: (state) => state.menus,
  hasRoute: (state) => (name) => !state.loaded || state.routes.indexOf(name) >= 0,
  hasPermission: (state) => (perm) => {
    if (!perm || !state.permissions.length) return true
    return state.permissions.indexOf(perm) >= 0
  }
}

export default { namespaced: true, state, mutations, actions, getters }
