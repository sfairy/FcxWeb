import { defineStore } from "pinia";
import { userLogin, getUserInfo } from "@/api/User";
import type { DynamicRecord } from "@/types/dynamic";

const TOKEN_KEY = "fcxweb-token";
const USER_KEY = "fcxweb-user";

export const useUserStore = defineStore("user", {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || "",
    info: JSON.parse(localStorage.getItem(USER_KEY) || "null") as DynamicRecord | null
  }),
  actions: {
    setToken(token: string) {
      this.token = token || "";
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    },
    setInfo(info: DynamicRecord | null) {
      this.info = info || null;
      if (info) localStorage.setItem(USER_KEY, JSON.stringify(info));
      else localStorage.removeItem(USER_KEY);
    },
    async login(payload: DynamicRecord) {
      const body = {
        Username: payload.Username || payload.username,
        password: payload.password,
        appid: payload.appid || ""
      };
      const response = (await userLogin(body)) as DynamicRecord;
      const data = (response && (response.data || response)) as DynamicRecord;
      if (!data || !data.token) {
        throw new Error((response && response.msg) || "登录失败");
      }
      this.setToken(data.token);
      this.setInfo(data.user || {});
      if (data.user && data.user.ProjectUUID) {
        localStorage.setItem("fcxweb-project", data.user.ProjectUUID);
      }
      return data;
    },
    async fetchInfo() {
      const response = (await getUserInfo()) as DynamicRecord;
      const info = response && response.data;
      if (info) this.setInfo(info);
      return info;
    },
    logout() {
      this.setToken("");
      this.setInfo(null);
    }
  }
});

export type UserStore = ReturnType<typeof useUserStore>;
