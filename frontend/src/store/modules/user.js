// 用户态模块：登录、令牌与当前用户信息。
// 后端契约：POST /v1/user/login → {code, token, user:{username,name,role,admin,uuid}}
import { userLogin, userRoutes } from "@/api/user"

const TOKEN_KEY = "ism-token"

const state = {
  token: localStorage.getItem(TOKEN_KEY) || "",
  info: JSON.parse(localStorage.getItem("ism-user") || "null")
}

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token
    if (token) {
      localStorage.setItem(TOKEN_KEY, token)
    } else {
      localStorage.removeItem(TOKEN_KEY)
    }
  },
  SET_INFO(state, info) {
    state.info = info
    if (info) {
      localStorage.setItem("ism-user", JSON.stringify(info))
    } else {
      localStorage.removeItem("ism-user")
    }
  }
}

const actions = {
  // login 调后端校验口令，成功后持久化令牌与用户信息
  login({ commit }, { username, password }) {
    return userLogin({ username, password }).then((res) => {
      if (!res || res.code !== 0) {
        return Promise.reject(new Error((res && res.msg) || "登录失败"))
      }
      commit("SET_TOKEN", res.token)
      commit("SET_INFO", res.user)
      return res
    })
  },
  // loadRoutes 拉取当前用户可访问菜单树（登录白名单接口，失败回退空数组）
  loadRoutes({ commit }) {
    return userRoutes()
      .then((res) => (res && res.code === 0 && res.data) || [])
      .catch(() => [])
  },
  // logout 清空本地登录态并跳转登录页
  logout({ commit }) {
    commit("SET_TOKEN", "")
    commit("SET_INFO", null)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}