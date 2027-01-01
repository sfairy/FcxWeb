// any-boundary: restored decompiled module surface
// 账户会话状态模块：登录后用户、角色、权限与菜单配置（组件通过 account/* 访问）。
const loadUser: any = () => {
  try {
    return JSON.parse(localStorage.getItem("ism-user") || "null");
  } catch (_: any) {
    return null;
  }
};
const moduleState: any = {
  user: loadUser(),
  roles: [],
  permissions: [],
  routesConfig: []
};
const mutations: any = {
  SET_USER(moduleStateSecondary?: any, user?: any) {
    moduleStateSecondary.user = user || null;
    try {
      if (user) localStorage.setItem("ism-user", JSON.stringify(user));else localStorage.removeItem("ism-user");
    } catch (_: any) {}
  },
  SET_ROLES(moduleStateTertiary?: any, roles?: any) {
    moduleStateTertiary.roles = Array.isArray(roles) ? roles : [];
  },
  SET_PERMISSIONS(moduleStateQuaternary?: any, permissions?: any) {
    moduleStateQuaternary.permissions = Array.isArray(permissions) ? permissions : [];
  },
  SET_ROUTES_CONFIG(moduleStateQuinary?: any, config?: any) {
    moduleStateQuinary.routesConfig = Array.isArray(config) ? config : [];
  }
};
const actions: any = {
  setUser({
    commit
  }: any, user?: any) {
    commit("SET_USER", user);
    return user;
  },
  setRoles({
    commit
  }: any, roles?: any) {
    commit("SET_ROLES", roles);
    return roles;
  },
  setPermissions({
    commit
  }: any, permissions?: any) {
    commit("SET_PERMISSIONS", permissions);
    return permissions;
  },
  setRoutesConfig({
    commit
  }: any, config?: any) {
    commit("SET_ROUTES_CONFIG", config);
    return config;
  }
};
const getters: any = {
  user: (moduleStateSenary?: any) => moduleStateSenary.user || {},
  roles: (moduleStateSeptenary?: any) => moduleStateSeptenary.roles || [],
  permissions: (moduleStateOctonary?: any) => moduleStateOctonary.permissions || [],
  routesConfig: (moduleStateNonary?: any) => moduleStateNonary.routesConfig || []
};
export default {
  namespaced: true,
  state: moduleState,
  mutations,
  actions,
  getters
};
