import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import menuTitlesJson from "@/config/MenuTitles.json";
import { fetchLicenseStatus } from "@/api/services/LicenseApi";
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

router.beforeEach(async (to?: DynamicValue, _from?: DynamicValue, next?: DynamicValue) => {
  const meta: DynamicValue = to.meta || {};
  const entityName: DynamicValue = (meta.name as string) || (to.name as string);
  const title: DynamicValue = entityName === "login" ? "login" : menuTitles[entityName] || (meta.title as string) || (to.meta && (to.meta.pageTitle as string));
  document.title = title ? `FcxWeb 组态监控软件 | ${title}` : "FcxWeb 组态监控软件";
  const path: string = String(to.path || "");
  if (ALWAYS_PUBLIC_PATHS.includes(path)) return next();

  const licensed = await fetchLicenseStatus();
  if (LICENSE_PATHS.includes(path)) {
    if (licensed) return next("/login");
    return next();
  }
  if (!licensed) {
    // 未授权或已过期时统一进入授权激活页，激活成功后无需刷新即可继续。
    return next({ path: "/license", query: path && path !== "/" ? { redirect: to.fullPath } : undefined });
  }
  if (meta.public) return next();
  const token: DynamicValue = localStorage.getItem("fcxweb-token");
  if (!token && path !== "/login") {
    return next({
      path: "/login",
      query: {
        redirect: to.fullPath
      }
    });
  }
  next();
});

export default router;
