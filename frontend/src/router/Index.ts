import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import menuTitlesJson from "@/config/MenuTitles.json";
import { routes as baseRoutes } from "./routes";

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

router.beforeEach((to?: DynamicValue, _from?: DynamicValue, next?: DynamicValue) => {
  const meta: DynamicValue = to.meta || {};
  const entityName: DynamicValue = (meta.name as string) || (to.name as string);
  const title: DynamicValue = entityName === "login" ? "login" : menuTitles[entityName] || (meta.title as string) || (to.meta && (to.meta.pageTitle as string));
  document.title = title ? `FcxWeb 组态监控软件 | ${title}` : "FcxWeb 组态监控软件";
  const token: DynamicValue = localStorage.getItem("fcxweb-token");
  if (meta.public) return next();
  if (!token && to.path !== "/login") {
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
