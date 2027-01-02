import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import menuTitlesJson from "@/config/MenuTitles.json";
import { fetchLicenseStatus } from "@/api/services/LicenseApi";
import { getUserInfo } from "@/api/User";
import * as request from "@/api/client";
import { useAccountStore } from "@/stores/account";
import { usePermissionStore } from "@/stores/permission";
import { routes as baseRoutes } from "./routes";
import type { DynamicValue } from "@/types/dynamic";

const menuTitles: Record<string, string> = menuTitlesJson as Record<string, string>;

const routes: RouteRecordRaw[] = [
  ...baseRoutes,
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404"
  }
];

const router: DynamicValue = createRouter({
  history: createWebHistory(),
  routes
});

const LICENSE_PATHS = ["/license", "/auth"];
const ALWAYS_PUBLIC_PATHS = ["/404"];

function sessionPayload(record: DynamicValue): DynamicValue | null {
  if (!record) return null;
  if (record.code === 200 || record.code === 1 || record.info || record.user) return record;
  return null;
}

function resolveSafeRedirect(to?: DynamicValue): string {
  const rawRedirect: DynamicValue = to && to.query && to.query.redirect;
  const redirectTarget: DynamicValue = Array.isArray(rawRedirect) ? rawRedirect[0] : rawRedirect;
  const redirectText: string = String(redirectTarget || "").trim();
  if (!redirectText.startsWith("/") || redirectText.startsWith("//")) return "";
  const basePath: string = redirectText.split("?")[0];
  if (["/login", "/loginPhone", "/license", "/auth"].includes(basePath)) return "";
  return redirectText;
}

async function restoreSession(): Promise<void> {
  // 严格安全模式：会话由 HttpOnly Cookie 承载，刷新页面后通过探针接口恢复内存会话。
  if (request.hasAuthToken(request.authModes.BEARER)) return;
  try {
    const response: DynamicValue = await getUserInfo();
    const payload: DynamicValue = sessionPayload(response?.data);
    if (payload) {
      request.markSessionActive(true);
      const info: DynamicValue = payload.info || payload.user || {};
      const account = useAccountStore();
      account.setUser(info);
      account.setRoles([info.role || info.Role || (info.admin ? "Admin" : "User")]);
      account.setPermissions(payload.permissions || []);
      const menus: DynamicValue = payload.Menu || payload.menu || info.Menu || [];
      account.setRoutesConfig(menus);
      const permission = usePermissionStore();
      if (Array.isArray(menus) && menus.length) {
        permission.loadMenus(menus);
      }
    }
  } catch {
    request.markSessionActive(false);
  }
}

router.beforeEach(async (to?: DynamicValue, _from?: DynamicValue, next?: DynamicValue) => {
  const meta: DynamicValue = to.meta || {};
  const entityName: DynamicValue = (meta.name as string) || (to.name as string);
  const title: DynamicValue = entityName === "login" ? "login" : menuTitles[entityName] || (meta.title as string) || (to.meta && (to.meta.pageTitle as string));
  document.title = title ? `ISM 组态监控软件 | ${title}` : "ISM 组态监控软件";
  const path: string = String(to.path || "");
  if (ALWAYS_PUBLIC_PATHS.includes(path)) return next();

  const licensed = await fetchLicenseStatus();
  if (LICENSE_PATHS.includes(path)) {
    if (licensed) {
      const rawRedirect: DynamicValue = to.query && to.query.redirect;
      const redirectTarget: DynamicValue = Array.isArray(rawRedirect) ? rawRedirect[0] : rawRedirect;
      const redirectText: string = String(redirectTarget || "").trim();
      if (
        redirectText.startsWith("/") &&
        !redirectText.startsWith("//") &&
        !LICENSE_PATHS.includes(redirectText.split("?")[0])
      ) {
        return next(redirectText);
      }
      return next("/login");
    }
    return next();
  }
  if (!licensed) {
    // 未授权或已过期时统一进入授权激活页，激活成功后无需刷新即可继续。
    return next({ path: "/license", query: path && path !== "/" ? { redirect: to.fullPath } : undefined });
  }
  if (meta.public) {
    if (path === "/login" || path === "/loginPhone") {
      await restoreSession();
      if (request.hasAuthToken(request.authModes.BEARER)) {
        return next(resolveSafeRedirect(to) || "/project");
      }
    }
    return next();
  }

  await restoreSession();
  if (!request.hasAuthToken(request.authModes.BEARER) && path !== "/login" && path !== "/loginPhone") {
    return next({
      path: "/login",
      query: {
        redirect: to.fullPath
      }
    });
  }
  if (request.hasAuthToken(request.authModes.BEARER) && (path === "/login" || path === "/loginPhone")) {
    return next(resolveSafeRedirect(to) || "/project");
  }
  if (request.hasAuthToken(request.authModes.BEARER) && path !== "/login" && path !== "/loginPhone" && path !== "/Setting/Account") {
    const accountState = useAccountStore();
    const current: DynamicValue = accountState.user || {};
    if (current.mustChangePassword || current.must_change_password) {
      return next({ path: "/Setting/Account", query: { tab: "security" } });
    }
  }
  next();
});

export default router;
