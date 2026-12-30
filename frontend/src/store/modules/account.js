// 账户会话状态模块：登录后用户、角色、权限与菜单配置（组件通过 account/* 访问）。
const loadUser = () => {
  try { return JSON.parse(localStorage.getItem("ism-user") || "null") } catch (_) { return null }
}

const state = {
  user: loadUser(),
  roles: [],
  permissions: [],
  routesConfig: []
}

const mutations = {
  SET_USER(state, user) {
    state.user = user || null
    try {
      if (user) localStorage.setItem("ism-user", JSON.stringify(user))
      else localStorage.removeItem("ism-user")
    } catch (_) {}
  },
  SET_ROLES(state, roles) {
    state.roles = Array.isArray(roles) ? roles : []
  },
  SET_PERMISSIONS(state, permissions) {
    state.permissions = Array.isArray(permissions) ? permissions : []
  },
  SET_ROUTES_CONFIG(state, config) {
    state.routesConfig = Array.isArray(config) ? config : []
  }
}

const actions = {
  setUser({ commit }, user) { commit("SET_USER", user); return user },
  setRoles({ commit }, roles) { commit("SET_ROLES", roles); return roles },
  setPermissions({ commit }, permissions) { commit("SET_PERMISSIONS", permissions); return permissions },
  setRoutesConfig({ commit }, config) { commit("SET_ROUTES_CONFIG", config); return config }
}

const getters = {
  user: (state) => state.user || {},
  roles: (state) => state.roles || [],
  permissions: (state) => state.permissions || [],
  routesConfig: (state) => state.routesConfig || []
}

export default { namespaced: true, state, mutations, actions, getters }
