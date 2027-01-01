// any-boundary: restored decompiled module surface
// 项目上下文模块：项目列表、当前项目切换与持久化。
import request from "@/utils/Request";
const moduleState: any = {
  list: JSON.parse(localStorage.getItem("ism-projects") || "[]"),
  uuid: localStorage.getItem("ism-project") || ""
};
const mutations: any = {
  SET_LIST(moduleStateSecondary?: any, entryList?: any) {
    moduleStateSecondary.list = entryList || [];
    localStorage.setItem("ism-projects", JSON.stringify(moduleStateSecondary.list));
  },
  SET_UUID(moduleStateTertiary?: any, uuid?: any) {
    moduleStateTertiary.uuid = uuid || "";
    if (uuid) localStorage.setItem("ism-project", uuid);else localStorage.removeItem("ism-project");
  }
};
const actions: any = {
  loadProjects({
    commit
  }: any) {
    return request({
      url: "/ProjectList",
      method: "get",
      params: {
        page: 1,
        size: 500
      }
    }).then((responseResult?: any) => {
      const entryListSecondary: any = responseResult && responseResult.data || [];
      commit("SET_LIST", entryListSecondary);
      if (!moduleState.uuid && entryListSecondary.length) {
        commit("SET_UUID", entryListSecondary[0].uuid || entryListSecondary[0].UUID || "");
      }
      return entryListSecondary;
    }).catch(() => []);
  },
  switchProject({
    commit
  }: any, uuid?: any) {
    commit("SET_UUID", uuid);
  }
};
export default {
  namespaced: true,
  state: moduleState,
  mutations,
  actions
};
