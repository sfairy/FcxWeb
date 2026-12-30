// 项目上下文模块：项目列表、当前项目切换与持久化。
import request from "@/utils/request"

const state = {
  list: JSON.parse(localStorage.getItem("ism-projects") || "[]"),
  uuid: localStorage.getItem("ism-project") || ""
}

const mutations = {
  SET_LIST(state, list) {
    state.list = list || []
    localStorage.setItem("ism-projects", JSON.stringify(state.list))
  },
  SET_UUID(state, uuid) {
    state.uuid = uuid || ""
    if (uuid) localStorage.setItem("ism-project", uuid)
    else localStorage.removeItem("ism-project")
  }
}

const actions = {
  loadProjects({ commit }) {
    return request({ url: "/ProjectList", method: "get", params: { page: 1, size: 500 } })
      .then((res) => {
        const list = (res && res.data) || []
        commit("SET_LIST", list)
        if (!state.uuid && list.length) {
          commit("SET_UUID", list[0].uuid || list[0].UUID || "")
        }
        return list
      })
      .catch(() => [])
  },
  switchProject({ commit }, uuid) {
    commit("SET_UUID", uuid)
  }
}

export default { namespaced: true, state, mutations, actions }
