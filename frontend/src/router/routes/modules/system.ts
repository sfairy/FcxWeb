// Router routes for the system domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
{
    path: "/403",
    name: "403",
    component: () => import("@/views/ops/Error403.vue"),
    meta:   {
    "name": "403",
    "title": "403",
    "hidden": true,
    "chunks": [
      "chunk-51b25308"
    ],
    "public": true
  }
  },
{
    path: "/500",
    name: "Exp500",
    component: () => import("@/views/ops/Error500.vue"),
    meta:   {
    "name": "500",
    "title": "Exp500",
    "hidden": true,
    "chunks": [
      "chunk-2c49214f"
    ],
    "public": true
  }
  },
{
    path: "/Project",
    name: "项目",
    component: () => import("@/views/system/Project.vue"),
    meta:   {
    "name": "Project",
    "title": "项目",
    "hidden": true,
    "icon": "database",
    "authority": {
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-455b4b7c",
      "chunk-e30b6dbe",
      "vendor"
    ]
  }
  },
{
    path: "/Help",
    name: "帮助入口",
    component: () => import("@/views/system/Help.vue"),
    meta:   {
    "name": "Help",
    "title": "帮助入口",
    "hidden": false,
    "icon": "question-circle",
    "chunks": [
      "chunk-4ff7b317"
    ]
  }
  }
];

export const children: RouteRecordRaw[] = [
{
      path: "/DeviceModel/SystemData",
      name: "系统变量",
      component: () => import("@/views/system/SystemData.vue"),
      meta:     {
      "name": "SystemData",
      "title": "系统变量",
      "parent": "DeviceModel",
      "hidden": false,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-0d81751c",
        "vendor"
      ]
    }
    },
{
      path: "/Application",
      name: "应用管理",
      component: () => import("@/views/system/Application.vue"),
      meta:     {
      "name": "Application",
      "title": "应用管理",
      "parent": "root",
      "hidden": false,
      "icon": "pic-right",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-6d812022",
        "vendor"
      ]
    }
    },
{
      path: "/Network/SystemNetwork",
      name: "网络",
      component: () => import("@/views/system/SystemNetwork.vue"),
      meta:     {
      "name": "SystemNetwork",
      "title": "网络",
      "parent": "Network",
      "hidden": false,
      "icon": "ie",
      "chunks": [
        "chunk-29cd85f2"
      ]
    }
    },
{
      path: "/Setting/SystemParams",
      name: "系统参数",
      component: () => import("@/views/system/SystemParams.vue"),
      meta:     {
      "name": "SystemParams",
      "title": "系统参数",
      "parent": "Setting",
      "hidden": false,
      "icon": "tool",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-6db78b2a",
        "vendor"
      ]
    }
    },
{
      path: "/Setting/RoleManager",
      name: "角色管理",
      component: () => import("@/views/system/RoleManager.vue"),
      meta:     {
      "name": "RoleManager",
      "title": "角色管理",
      "parent": "Setting",
      "hidden": false,
      "icon": "team",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-19afde52"
      ]
    }
    },
{
      path: "/Help",
      name: "帮助",
      component: () => import("@/views/system/Help.vue"),
      meta:     {
      "name": "Help",
      "title": "帮助",
      "parent": "root",
      "hidden": false,
      "icon": "question-circle",
      "authority": {
        "role": [
          "Admin"
        ]
      }
    }
    },
{
      path: "/Help/AboutSystem",
      name: "关于",
      component: () => import("@/views/system/AboutSystem.vue"),
      meta:     {
      "name": "AboutSystem",
      "title": "关于",
      "parent": "Help",
      "hidden": false,
      "icon": "profile",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-775e92b5",
        "vendor"
      ]
    }
    },
{
      path: "/Setting/MenuManager",
      name: "ext_MenuManager",
      component: () => import("@/views/system/MenuManager.vue"),
      meta: {"name":"MenuManager","title":"MenuManager","parent":"root","hidden":true,"extension":true}
    }
];
