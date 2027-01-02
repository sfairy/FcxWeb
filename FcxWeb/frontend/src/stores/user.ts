import { defineStore } from "pinia";
import { userLogin, getUserInfo, userLogout } from "@/api/User";
import type { DynamicRecord } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";

/**
 * 用户会话 store：严格安全模式下不在 localStorage 中保存 token 或用户凭据，
 * 会话只依赖 HttpOnly Cookie，store 内仅保存运行期资料。
 */
export const useUserStore: DynamicValue = defineStore("user", {
  state: () => ({
    token: "",
    info: null as DynamicRecord | null
  }),
  actions: {
    setToken(token: string) {
      // 仅内存标记，不持久化
      this.token = token || "";
    },
    setInfo(info: DynamicRecord | null) {
      this.info = info || null;
    },
    async login(payload: DynamicRecord) {
      const body: DynamicValue = {
        Username: payload.Username || payload.username,
        password: payload.password,
        appid: payload.appid || ""
      };
      const response: DynamicValue = (await userLogin(body)) as DynamicRecord;
      const data: DynamicValue = (response && (response.data || response)) as DynamicRecord;
      if (!data || !isSuccessCode(data.code)) {
        throw new Error((response && response.msg) || "登录失败");
      }
      this.setToken("cookie-session");
      this.setInfo((data.data && data.data.user) || {});
      return data;
    },
    async fetchInfo() {
      const response: DynamicValue = (await getUserInfo()) as DynamicRecord;
      const info: DynamicValue = response && (response.data?.info || response.data?.user);
      if (info) this.setInfo(info);
      return info;
    },
    async logout() {
      try {
        await userLogout();
      } catch {
        // ignore network errors, local state still cleared
      }
      this.setToken("");
      this.setInfo(null);
    }
  }
});

export type UserStore = ReturnType<typeof useUserStore>;
