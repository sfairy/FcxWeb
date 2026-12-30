// 用户态模块：登录、令牌与当前用户信息。
// 后端契约：POST /login {Username, password, appid} -> {code:1000, data:{token,user,permissions,...}}
import { userLogin, getUserInfo } from "@/api/user"

const TOKEN_KEY = "ism-token"
const USER_KEY = "ism-user"

const state = {
  token: localStorage.getItem(TOKEN_KEY) || "",
  info: JSON.parse(localStorage.getItem(USER_KEY) || "null")
}

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token || ""
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  },
  SET_INFO(state, info) {
    state.info = info || null
    if (info) localStorage.setItem(USER_KEY, JSON.stringify(info))
    else localStorage.removeItem(USER_KEY)
  }
}

const actions = {
  login({ commit }, payload) {
    const body = {
      Username: payload.Username || payload.username,
      password: payload.password,
      appid: payload.appid || ""
    }
    return userLogin(body).then((res) => {
      const data = res && (res.data || res)
      if (!data || !data.token) {
        return Promise.reject(new Error((res && res.msg) || "登录失败"))
      }
      commit("SET_TOKEN", data.token)
      commit("SET_INFO", data.user || {})
      if (data.user && data.user.ProjectUUID) {
        localStorage.setItem("ism-project", data.user.ProjectUUID)
      }
      return data
    })
  },
  fetchInfo({ commit }) {
    return getUserInfo().then((res) => {
      const info = res && res.data
      if (info) commit("SET_INFO", info)
      return info
    })
  },
  logout({ commit }) {
    commit("SET_TOKEN", "")
    commit("SET_INFO", null)
  }
}

export default { namespaced: true, state, mutations, actions }
