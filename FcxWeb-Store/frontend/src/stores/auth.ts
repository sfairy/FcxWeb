import { defineStore } from "pinia";
import type { StoreUser } from "@/api/types";
import { clearSession, readToken, readUser, writeToken, writeUser } from "@/utils/storage";

interface AuthState {
  token: string;
  user: StoreUser | null;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    token: readToken(),
    user: readUser()
  }),
  getters: {
    isLoggedIn: (state): boolean => Boolean(state.token),
    displayName: (state): string => state.user?.name || "管理员"
  },
  actions: {
    setSession(token: string, user: StoreUser): void {
      this.token = token;
      this.user = user;
      writeToken(token);
      writeUser(user);
    },
    setUser(user: StoreUser): void {
      this.user = user;
      writeUser(user);
    },
    logout(): void {
      this.token = "";
      this.user = null;
      clearSession();
    }
  }
});
