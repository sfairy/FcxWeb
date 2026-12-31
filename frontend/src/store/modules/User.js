// 用户态模块：登录、令牌与当前用户信息。
// 后端契约：POST /login {Username, password, appid} -> {code:1000, data:{token,user,permissions,...}}
import { userLogin, getUserInfo } from "@/api/User";
const TOKEN_KEY = "ism-token";
const USER_KEY = "ism-user";
const moduleState = {
  token: localStorage.getItem(TOKEN_KEY) || "",
  info: JSON.parse(localStorage.getItem(USER_KEY) || "null")
};
const mutations = {
  SET_TOKEN(moduleStateSecondary, token) {
    moduleStateSecondary.token = token || "";
    if (token) localStorage.setItem(TOKEN_KEY, token);else localStorage.removeItem(TOKEN_KEY);
  },
  SET_INFO(moduleStateTertiary, detailInfo) {
    moduleStateTertiary.info = detailInfo || null;
    if (detailInfo) localStorage.setItem(USER_KEY, JSON.stringify(detailInfo));else localStorage.removeItem(USER_KEY);
  }
};
const actions = {
  login({
    commit
  }, payload) {
    const body = {
      Username: payload.Username || payload.username,
      password: payload.password,
      appid: payload.appid || ""
    };
    return userLogin(body).then(responseResult => {
      const payloadData = responseResult && (responseResult.data || responseResult);
      if (!payloadData || !payloadData.token) {
        return Promise.reject(new Error(responseResult && responseResult.msg || "登录失败"));
      }
      commit("SET_TOKEN", payloadData.token);
      commit("SET_INFO", payloadData.user || {});
      if (payloadData.user && payloadData.user.ProjectUUID) {
        localStorage.setItem("ism-project", payloadData.user.ProjectUUID);
      }
      return payloadData;
    });
  },
  fetchInfo({
    commit
  }) {
    return getUserInfo().then(responseResultSecondary => {
      const detailInfoSecondary = responseResultSecondary && responseResultSecondary.data;
      if (detailInfoSecondary) commit("SET_INFO", detailInfoSecondary);
      return detailInfoSecondary;
    });
  },
  logout({
    commit
  }) {
    commit("SET_TOKEN", "");
    commit("SET_INFO", null);
  }
};
export default {
  namespaced: true,
  state: moduleState,
  mutations,
  actions
};
