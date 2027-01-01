import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import { readToken } from "@/utils/storage";

const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/Login.vue"),
    meta: { public: true, title: "登录" }
  },
  {
    path: "/register",
    name: "Register",
    component: () => import("@/views/Register.vue"),
    meta: { public: true, title: "注册" }
  },
  {
    path: "/",
    component: () => import("@/components/StoreLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      { path: "", redirect: "/AuthCode" },
      {
        path: "AuthCode",
        name: "AuthCode",
        component: () => import("@/views/AuthCode.vue"),
        meta: { requiresAuth: true, title: "授权码管理" }
      },
      {
        path: "Profile",
        name: "Profile",
        component: () => import("@/views/Profile.vue"),
        meta: { requiresAuth: true, title: "个人中心" }
      }
    ]
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/AuthCode"
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  const title = typeof to.meta.title === "string" ? to.meta.title : "";
  document.title = title ? `${title} | FcxWeb-Store 授权商店` : "FcxWeb-Store 授权商店";
  const token = readToken();
  if (to.meta.requiresAuth && !token) {
    return next({
      path: "/login",
      query: to.fullPath && to.fullPath !== "/" ? { redirect: to.fullPath } : undefined
    });
  }
  if (to.meta.public && token) {
    return next("/AuthCode");
  }
  next();
});

export default router;
