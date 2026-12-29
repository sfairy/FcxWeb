// 权限模块：菜单树与可访问路由占位，菜单数据源为后端 MenuConfig。
const state = {
  // 完整菜单树，来自 conf/MenuConfig.json 对应的后端接口
  menus: [],
  // 当前用户有权访问的路由名集合
  routes: []
}

const mutations = {
  SET_MENUS(state, menus) {
    state.menus = menus
  },
  SET_ROUTES(state, routes) {
    state.routes = routes
  }
}

const actions = {
  // 占位：由 projectMenu 业务域下发
  loadMenus({ commit }) {
    commit("SET_MENUS", [])
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}