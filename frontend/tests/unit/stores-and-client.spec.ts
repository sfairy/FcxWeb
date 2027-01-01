import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { useAccountStore } from "@/stores/account";
import { clearAuthTokens, getAuthToken, hasAuthToken, setAuthToken } from "@/api/client";

describe("Pinia stores", () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

  it("persists account user and clears it on logout", () => {
    const store = useAccountStore();
    store.setUser({ Username: "admin", Role: "Admin" });
    expect(store.user).toEqual({ Username: "admin", Role: "Admin" });
    expect(localStorage.getItem("ism-user")).toContain("admin");
    store.setUser(null);
    expect(store.user).toBeNull();
    expect(localStorage.getItem("ism-user")).toBeNull();
  });

  it("stores roles, permissions and route configs with array normalization", () => {
    const store = useAccountStore();
    store.setRoles(["Admin"]);
    store.setPermissions(["read"]);
    store.setRoutesConfig([{ path: "/dashboard" }]);
    expect(store.roles).toEqual(["Admin"]);
    expect(store.permissions).toEqual(["read"]);
    expect(store.routesConfig).toEqual([{ path: "/dashboard" }]);
  });
});

describe("API client auth layer", () => {
  beforeEach(() => {
    localStorage.clear();
    document.cookie = "Authorization=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    clearAuthTokens();
  });

  it("sets and clears bearer tokens", () => {
    setAuthToken({ token: "token-123", expireAt: Date.now() + 60000 });
    expect(getAuthToken()).toBe("token-123");
    expect(hasAuthToken()).toBe(true);
    expect(localStorage.getItem("ism-token")).toBe("token-123");
    clearAuthTokens();
    expect(hasAuthToken()).toBe(false);
  });
});
