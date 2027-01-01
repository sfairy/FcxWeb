// Router routes for the errors domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
{
    path: "/:pathMatch(.*)*",
    name: "404",
    component: () => import("@/views/ops/Error404.vue"),
    meta: {
      title: "404",
      hidden: true
    }
  }
];

export const children: RouteRecordRaw[] = [
];
