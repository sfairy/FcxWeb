// 用户态模块：登录信息与令牌占位。
const state = {
  token: localStorage.getItem("ism-token") || "",
  info: null
}

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token
  },
  SET_INFO(state, info) {
    state.info = info
  }
}

const actions = {
  // 占位：实际登录接口由 user 业务域提供
  login({ commit }, payload) {
    commit("SET_TOKEN", payload.token)
    commit("SET_INFO", payload.info)
  },
  // 占位：清空本地登录态
  logout({ commit }) {
    localStorage.removeItem("ism-token")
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