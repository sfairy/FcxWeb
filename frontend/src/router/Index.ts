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

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem("ism-token");
  if (to.meta && to.meta.public) return next();
  if (!token && to.path !== "/login") {
    return next({
      path: "/login",
      query: {
        redirect: to.fullPath
      }
    });
  }
  const meta = to.meta || {};
  const entityName = (meta.name as string) || (to.name as string);
  const title = menuTitles[entityName] || (meta.title as string);
  if (title) document.title = title + " - ISM 工业监控平台";
  next();
});

export default router;
