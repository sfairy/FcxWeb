// 权限模块：菜单树与可访问路由。
// 数据源：/v1/user/routes（后端按角色 menu_permission 过滤后的全局菜单目录）。
// 菜单节点结构：{key, name, path, children}（conf/MenuConfig.json 契约）。
import { userRoutes } from "@/api/user"

// 后端菜单 key → 前端路由名对齐表。
// MenuConfig.json 的 router 名与 src/router/index.js 的 name 一一对应，
// 少数节点名存在大小写差异（OPCUAModel/SnmpModel 等），此处做显式映射。
const ROUTE_ALIAS = {
  OPCUAModel: "OPCUAModel",
  OpcuaAdd: "OpcuaAdd",
  OpcuaNodeid: "OpcuaNodeid",
  OpcuaDetail: "OpcuaDetail",
  SnmpModel: "SnmpModel"
}

function toRouteName(key) {
  return ROUTE_ALIAS[key] || key
}

const state = {
  // 完整菜单树（后端下发）
  menus: [],
  // 当前用户有权访问的路由名集合
  routes: [],
  // 是否已加载
  loaded: false
}

const mutations = {
  SET_MENUS(state, menus) {
    state.menus = menus || []
    // 展开菜单树收集可访问路由名
    const names = []
    const walk = (nodes) => {
      ;(nodes || []).forEach((n) => {
        if (n.key) names.push(toRouteName(n.key))
        walk(n.children)
      })
    }
    walk(state.menus)
    state.routes = names
    state.loaded = true
  }
}

const actions = {
  // loadMenus 拉取菜单树；失败时回退全局目录（由后端未带令牌时的兜底保证）
  loadMenus({ commit }) {
    return userRoutes()
      .then((res) => {
        const menus = (res && res.code === 0 && res.data) || []
        commit("SET_MENUS", menus)
        return menus
      })
      .catch(() => {
        commit("SET_MENUS", [])
        return []
      })
  }
}

// 菜单树 → amis 导航 options（侧边栏用）
function menuToAmisOptions(nodes) {
  return (nodes || []).map((n) => ({
    label: n.name || n.key,
    to: "/" + n.key,
    children: n.children && n.children.length ? menuToAmisOptions(n.children) : undefined
  }))
}

const getters = {
  // amis nav options（侧边栏菜单）
  amisNavOptions: (state) => menuToAmisOptions(state.menus),
  // 扁平路由名集合
  routeNames: (state) => state.routes
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}