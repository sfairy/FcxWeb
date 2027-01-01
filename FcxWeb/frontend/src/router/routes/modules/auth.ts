// Router routes for the auth domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
{
    path: "/license",
    name: "license",
    component: () => import("@/views/auth/AuthPage.vue"),
    meta: {
      public: true,
      title: "授权"
    }
  },
{
    path: "/login",
    name: "登录",
    component: () => import("@/views/auth/Login.vue"),
    meta:   {
    "name": "login",
    "title": "登录",
    "hidden": true,
    "chunks": [
      "chunk-78423965",
      "vendor"
    ],
    "public": true
  }
  },
{
    path: "/auth",
    name: "授权",
    component: () => import("@/views/auth/AuthPage.vue"),
    meta:   {
    "name": "auth",
    "title": "授权",
    "hidden": true,
    "chunks": [
      "chunk-42800f88",
      "vendor"
    ],
    "public": true
  }
  },
{
    path: "/loginPhone",
    name: "手机登录",
    component: () => import("@/views/auth/LoginPhone.vue"),
    meta:   {
    "name": "loginPhone",
    "title": "手机登录",
    "hidden": true,
    "chunks": [
      "chunk-a0afa286",
      "vendor"
    ],
    "public": true
  }
  },
{
    path: "/AppLogin/:uid",
    name: "组态登录",
    component: () => import("@/views/auth/AppLogin.vue"),
    meta:   {
    "name": "AppLogin",
    "title": "组态登录",
    "hidden": true,
    "chunks": [
      "chunk-23184b51",
      "chunk-1d82d9c4",
      "chunk-72e8c9a2",
      "chunk-3c572690",
      "vendor"
    ]
  }
  }
];

export const children: RouteRecordRaw[] = [
{
      path: "/Setting/AccessToken",
      name: "API令牌",
      component: () => import("@/views/auth/AccessToken.vue"),
      meta:     {
      "name": "AccessToken",
      "title": "API令牌",
      "parent": "Setting",
      "hidden": false,
      "icon": "safety",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-459c19b3"
      ]
    }
    },
{
      path: "/Help/SystemAuth",
      name: "系统授权",
      component: () => import("@/views/auth/SystemAuth.vue"),
      meta:     {
      "name": "SystemAuth",
      "title": "系统授权",
      "parent": "Help",
      "hidden": false,
      "icon": "key",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-4f23a5e4",
        "vendor"
      ]
    }
    }
];
